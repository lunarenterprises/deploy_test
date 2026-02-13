var express = require("express");
var cors = require("cors");
var app = express();
var bodyparser = require("body-parser");
var https = require("https")
var http = require('http')
const fs = require('fs');
require('dotenv').config({ encoding: 'latin1' })
var morgan = require('morgan');
var logger = require('./util/logger');

const PORT = process.env.PORT || 7010;


if (process.env.NODE_ENV == "production") {
    // Hardcoded SSL certificate paths
    const privateKey = fs.readFileSync('/etc/ssl/private.key', 'utf8').toString();
    const certificate = fs.readFileSync('/etc/ssl/certificate.crt', 'utf8').toString();
    const ca = fs.readFileSync('/etc/ssl/ca_bundle.crt', 'utf8').toString();

    const options = { key: privateKey, cert: certificate, ca: ca };
    server = https.createServer(options, app);
    logger.info("Running in production with HTTPS");
} else {
    server = http.createServer(app);
    logger.info("Running in development with HTTP");
}

server = http.createServer(app);

app.use(
    bodyparser.urlencoded({
        extended: false,
    })
);

app.use(bodyparser.json());
app.use(cors());
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));
app.use(express.static('./', {
    maxAge: '1d' // Cache images for one day
}));

var mainRoute = require("./router");

app.use("/easygo", mainRoute);

// Only start server if not in test mode
if (process.env.NODE_ENV !== 'test') {
    const server = http.createServer(app);
    server.listen(PORT, () => {
        logger.info(`server running on port ${PORT}`);
    });
}

module.exports = app;


// // easygo.js

// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const http = require("http");
// const https = require("https");
// const fs = require("fs");
// require("dotenv").config({ encoding: "latin1" });
// const morgan = require("morgan");
// const logger = require("./util/logger");

// const app = express();
// const PORT = process.env.PORT || 7010;

// // Middleware
// app.use(
//     bodyParser.urlencoded({
//         extended: false,
//     })
// );
// app.use(bodyParser.json());
// app.use(cors());
// app.use(
//     morgan("combined", { stream: { write: (message) => logger.info(message.trim()) } })
// );
// app.use(
//     express.static("./", {
//         maxAge: "1d", // Cache images for one day
//     })
// );

// // Routes
// const mainRoute = require("./router");
// app.use("/easygo", mainRoute);

// // MySQL or DB connection (only in non-test mode)
// if (process.env.NODE_ENV !== "test") {
//     try {
//         const db = require("./config/db"); // your MySQL setup file
//         db.connect();
//         logger.info("Database connected successfully");
//     } catch (err) {
//         logger.error("Database connection failed", err);
//     }
// }

// // Only start server if NOT in test mode
// if (process.env.NODE_ENV !== "test") {
//     let server;

//     if (process.env.NODE_ENV === "production") {
//         // Uncomment and set SSL paths if using HTTPS
//         /*
//         const privateKey = fs.readFileSync('/etc/ssl/private.key', 'utf8');
//         const certificate = fs.readFileSync('/etc/ssl/certificate.crt', 'utf8');
//         const ca = fs.readFileSync('/etc/ssl/ca_bundle.crt', 'utf8');
//         const options = { key: privateKey, cert: certificate, ca: ca };
//         server = https.createServer(options, app);
//         logger.info("Running in production with HTTPS");
//         */
//         server = http.createServer(app); // fallback to HTTP if SSL not configured
//     } else {
//         server = http.createServer(app);
//         logger.info("Running in development with HTTP");
//     }

//     server.listen(PORT, () => {
//         logger.info(`Server running on port ${PORT}`);
//     });
// }

// // Export Express app for testing
// module.exports = app;
