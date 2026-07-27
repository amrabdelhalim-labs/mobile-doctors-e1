#!/bin/sh
set -eu

postgres_bin="$(pg_config --bindir)"

if [ ! -s "$PGDATA/PG_VERSION" ]; then
    runuser -u postgres -- "$postgres_bin/initdb" \
        --pgdata="$PGDATA" \
        --auth-local=trust \
        --auth-host=trust \
        --encoding=UTF8 \
        --no-locale
fi

runuser -u postgres -- "$postgres_bin/pg_ctl" \
    --pgdata="$PGDATA" \
    --options="-c listen_addresses=127.0.0.1 -p $DB_PORT" \
    --wait start

if ! runuser -u postgres -- "$postgres_bin/psql" \
    --host=127.0.0.1 \
    --port="$DB_PORT" \
    --dbname=postgres \
    --tuples-only \
    --command="SELECT 1 FROM pg_database WHERE datname = '$DB_NAME'" \
    | grep -q 1; then
    runuser -u postgres -- "$postgres_bin/createdb" \
        --host=127.0.0.1 \
        --port="$DB_PORT" \
        "$DB_NAME"
fi

node /app/app.js &
app_pid=$!

shutdown() {
    kill -TERM "$app_pid" 2>/dev/null || true
    wait "$app_pid" 2>/dev/null || true
    runuser -u postgres -- "$postgres_bin/pg_ctl" \
        --pgdata="$PGDATA" \
        --mode=fast stop >/dev/null 2>&1 || true
}

trap shutdown INT TERM EXIT
wait "$app_pid"
