const express = require("express");
const session = require("express-session");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax"
    }
}));

const passwordHash = bcrypt.hashSync(process.env.SITE_PASSWORD, 10);

// Login page
app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "login.html"));
});

// Check password
app.post("/login", async (req, res) => {
    const correct = await bcrypt.compare(
        req.body.password || "",
        passwordHash
    );

    if (correct) {
        req.session.loggedIn = true;
        return res.redirect("/");
    }

    res.send("Incorrect password. Go back and try again.");
});

// Protect website
app.use((req, res, next) => {
    if (req.session.loggedIn) return next();
    res.redirect("/login");
});

// Website pages and files
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "script.js"));
});

// Logout
app.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Noodle House running on port ${PORT}`);
});
