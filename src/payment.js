import express from "express";
import { db } from "./db.js";

const router = express.Router();

router.post('/ticket', async(req, res) =>{
    try{
        const{sessionid, seatid} = req.body;
        console.log("Order: ", sessionid, seatid, "received");

        const newticket ={
            sessionid : sessionid,
            seatid :seatid,
            date: new Date()
        };
        await db.collection('ticket').insertOne(newticket);
        seatid.forEach((seat)=>{
        const seatZone = seat.slice(1);
        const seatNum = seat.slice(0,1);
        db.collection('concert').updateOne({});
});
    }
    catch(error){
        console.log("Fail to save to database")
};} 
);
export default router;