import express from "express";
import { db, ObjectId } from "./db.js";

const router = express.Router();

router.post('/', async(req, res) =>{
    try{
        const{sessionid, seatid} = await req.body;
        const userId = await req.user.id;
        console.log(userId);
        console.log("Order: ", sessionid, seatid, "received");

        const newticket ={
            userid: userId,
            sessionid : sessionid,
            seatid :seatid,
            date: new Date()
        };
        await db.collection('ticket').insertOne(newticket);
        seatid.forEach(async (seat)=>{
            const seatZone = seat.slice(1);
            const seatNum = parseInt(seat.slice(0,1));
            const result = await db.collection('concert').updateOne({"Session._id": new ObjectId(sessionid)},{ "$push" : {[`Session.$.seats.booked_${seatZone}`] :  seatNum } });
            console.log(result);    
        });
    }
    catch(error){
        console.log(error);
};} 
);
export default router;