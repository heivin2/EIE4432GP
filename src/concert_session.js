import express from "express";
import {db, ObjectId } from "./db.js";

const router = express.Router();
const con = db.collection('concert');

async function fetch_session(Sessionid){
    const session = await con.findOne({"Session._id": new ObjectId(Sessionid)},{ projection: { "Session.$": 1, "_id": 0 } }).then((res)=>{return res.Session[0]});
    const concert = await con.findOne({"Session._id": new ObjectId(`${Sessionid}`)});
    return {session, concert};
}

async function fetch_seats(Sessionid){
    const session = await con.findOne({"Session._id": new ObjectId(Sessionid)},{ projection: { "Session.$": 1, "_id": 0 } }).then((res)=>{return res.Session[0]});
    return {session};
}

router.get('/:id', async (req, res)=>{
      if (!ObjectId.isValid(req.params.id)) {
        res.status(404).send("session not found");
        return;
      }
      const session = await fetch_session(req.params.id);
      if (!session) {
        console.log(session);
        res.status(404).send("session not found");
      } else {
        // res.render("session_page.ejs", {session});
        console.log(session);
        res.render('booking.ejs', {session});
      }
});

router.post('/', async (req, res)=>{
    const {id} = req.body;
      if (!ObjectId.isValid(id)) {
        res.status(404).send("session not found");
        return;
      }
      const session = await fetch_seats(id);
      if (!session) {
        console.log(session);
        res.status(404).send("session not found");
      } else {
        // res.render("session_page.ejs", {session});
        console.log(session);
        res.json(session);
      }
});

export default router;