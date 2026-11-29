import express from "express";
import {db, ObjectId } from "./db.js";

const router = express.Router();
const con = db.collection('session');

async function fetch_session(Sessionid){
    const session = await con.findOne({_id: new ObjectId(Sessionid)});
    const concert = await con.findOne({"Session._id": new ObjectId(Sessionid)});
    return {session, concert};
}

router.get('/:id', async (req, res)=>{
      if (!ObjectId.isValid(req.params.id)) {
        res.status(404).send("session not found");
        return;
      }
      const session = await fetch_session(req.params.id);
      if (!session) {
        res.status(404).send("session not found");
      } else {
        res.render("session_page.ejs", {session});
      }
});

export default router;