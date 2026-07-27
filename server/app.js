const express = require('express');
require('dotenv').config();
const routes = require('./routes');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const db = require('./models/database');

const app = express();
const port = process.env.PORT || 3000;
const clientDirectory = path.resolve(__dirname, process.env.CLIENT_DIST || 'public');

app.use(morgan('dev'));
app.use(cors());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use('/', routes);

if (fs.existsSync(clientDirectory)) {
    app.use(express.static(clientDirectory));
    app.use((req, res, next) => {
        if (req.method === 'GET' && req.accepts('html')) {
            return res.sendFile(path.join(clientDirectory, 'index.html'));
        }
        return next();
    });
}

app.use((req, res, next) => {
    const err = new Error('Not Found');
    err.status = 404;
    next(err);
});

app.use((err, req, res, next) => {
    res.status(err.status || 500);
    res.json({ error: err.message });
});

const start = async () => {
    await db.authenticate();
    await db.sync();

    return app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
};

if (require.main === module) {
    start().catch((err) => {
        console.error('Unable to start the application:', err);
        process.exitCode = 1;
    });
}

module.exports = { app, start };
