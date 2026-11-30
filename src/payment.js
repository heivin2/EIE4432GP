/*
Student ID: 26015839D, 26015388d
Student Name: Chui Chun Hei, Kwok Chun Lai
*/
import express from "express";
import { db, ObjectId } from "./db.js";

const router = express.Router();

async function TicketSend(userid, sessionid, seatid){
    try{
            const newticket ={
            userid: userid,
            sessionid : sessionid,
            seatid :seatid,
            date: new Date()
        };
        await db.collection('ticket').insertOne(newticket);
        seatid.forEach(async (seat)=>{
            const seatZone = seat.slice(0,1);
            const seatNum = parseInt(seat.slice(1));
            const result = await db.collection('concert').updateOne({"Session._id": new ObjectId(sessionid)},{ "$push" : {[`Session.$.seats.booked_${seatZone}`] :  seatNum } });
            console.log(result);    
            
        });    
    }
        catch(error){
        console.log(error);
    }
}
router.post('/', async(req, res) =>{
        const{sessionid, seatid} = await req.body;
        const userId = await req.user.id;
        const Ticket = await TicketSend (userId,sessionid, seatid);
        return res.status(200).json({ success: true });
    });
export default router;