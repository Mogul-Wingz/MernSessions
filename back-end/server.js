const express = require("express");
const app = express();
const cors = require("cors");

const session = require("express-session");
const MongoStore = require("connect-mongo");

require("dotenv").config({ path: "./config.env" });

const port = process.env.PORT;

app.use(cors(
    {
        origin: "http://localhost:3000",
        methods: ["GET,HEAD,PUT,PATCH,POST,DELETE"],
        credentials: true,
        optionsSuccessStatus: 204,
        allowedHeaders: ['Content-Type', 'Authorization']
    }
));

app.use(session(
    { 
        secret: 'keyboard cat',
        saveUninitialized: false, // don't create session until something stored
        resave: false, //don't save session if unmodified
        store: MongoStore.create({
            mongoUrl: process.env.ATLAS_URI,
        })
    }
));

const dbo = require("./db/conn");

app.use(express.json());

const recordRoutes = require("./routes/record");
app.use(require("./routes/session"));

app.use(recordRoutes);

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.listen(port, () => {
    dbo.connectToServer(function (err) {
        if (err) {
            console.error(err);
        }
    });
    console.log(`Server is running on port ${port}`);
});