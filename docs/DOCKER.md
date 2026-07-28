# Offline Docker demo

The release image contains the Expo web client, Express API, and a disposable
local PostgreSQL server. It starts with an empty database and requires no
external service, Google API key, or network access at runtime.

```bash
docker pull ghcr.io/amrabdelhalim-labs/mobile-doctors-e1:v1.0.1
docker run --rm -p 3000:3000 \
  ghcr.io/amrabdelhalim-labs/mobile-doctors-e1:v1.0.1
```

Open <http://localhost:3000>. Create a doctor and a patient account, sign in,
and browse the doctor directory. The location area displays a deliberate
offline placeholder. A real deployment can supply `GOOGLE_API_KEY` and build
with demo mode disabled to retain the original map behavior.

The bundled `JWT_SECRET` is explicitly demo-only. The container never connects
to a production database or deployment.


For automatic port selection and browser launch, see [the zero-config launcher guide](./LAUNCHER.md).
