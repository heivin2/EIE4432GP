/*
Student ID: 26015839D, 26015388d
Student Name: Chui Chun Hei, Kwok Chun Lai
*/
import http from "http";
import { URL } from "url";
import express from "express";
import session from 'express-session'
import {client, db, ObjectId} from "./db.js";
import login from './login.js'
import signin from './signin.js'
// import login from "./login.js";
import concert from "./concert.js";
import sessions from "./concert_session.js";
import payment from "./payment.js";
import passport from "passport";
import my_ticket from './ticket.js';
const app = express();
const PORT = 8080;

async function fetch_concert(req) {
  const response = await fetch(`http://${req.headers.host}/concertlist`);
  return await response.json();
}

async function check_db_connection() {
  try {
    await client.connect();
    const test = await db.collection('concert').findOne({'name': '311'});
    console.log("success!!!");
  } 
  catch (err) {
    console.error("Error connecting to the database:", err);
  }

}
function requireLogin(req, res, next) {
  if (req.isAuthenticated()) {
    next();
    return;
  }
  res.redirect("/login");
}

app.use(express.json());
app.use(
  session({
    secret: "your-secret-keykey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
    },
  }),
);
app.use(passport.initialize());
app.use(passport.session());
app.use(async (req, res, next) => {
  res.locals.isAuthenticated = req.isAuthenticated();
  if (!res.locals.isAuthenticated) {
    res.locals.currentUser = null;
    return next();
  }

  try {
    res.locals.currentUser = await db.collection('users').findOne(
      { _id: new ObjectId(req.user.id) },
      { projection: { _id: 0, username: 1, ProfileImage: 1 } }
    );
    next();
  } catch (err) {
    next(err);
  }
});
app.use(express.urlencoded({ extended: false}));
app.use('/', login);
app.use('/signin', signin);
app.use('/concerts', concert);
app.use("/sessions", sessions);
app.use("/ticket", payment);
app.use("/my_ticket", my_ticket);
app.use("/assets", express.static("static/assets"));
app.use("/scripts", express.static("static/scripts"));  
app.use("/styles", express.static("static/styles"));  
app.use('/ProfileImage',express.static("ProfileImage"));
app.get("/", async (req, res) => {
  res.render("index.ejs");
});


app.get("/support", (req, res) => {
  res.render("support.ejs");
});

app.get("/about", (req, res) => {
  res.render("about.ejs");
});

app.get("/menu.html", requireLogin, (req, res) => {
  res.sendFile("menu.html", { root: "static" });
});

app.get("/payment.html", requireLogin, (req, res) => {
  res.sendFile("payment.html", { root: "static" });
});

app.get("/login", (req, res) => {
  res.render("login.ejs");
});

app.get("/signin", (req, res) => {
  res.render("signin.ejs");
});

app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

app.listen(PORT, async () => {
  console.log(`Server is listening on http://0.0.0.0:${PORT}`);
  await check_db_connection();
});

