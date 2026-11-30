/*
Student ID: 26015839D, 26015388d
Student Name: Chui Chun Hei, Kwok Chun Lai
*/
import {db, ObjectId} from './db.js';
import express from "express";
const router = express.Router();
const Concert = db.collection('concert');
const Ticket = db.collection('ticket');
const User = db.collection('uesrs');
async function fecth_Ticket(userID){
    const ticket_info = await Ticket.find({"userid": userID}).toArray();
    let concert_info = []
    let seatID = []
    for(const ticket of ticket_info) {
        const sessioninfo = await Concert.findOne({"Session._id" : new ObjectId(ticket.sessionid)});
         concert_info.push(sessioninfo); 
         seatID.push(await ticket.seatid);
    };
    return {concert_info, seatID}
}

router.get('/', async (req,res) => {
    if (!req.isAuthenticated()){
        return res.redirect('login');
    }
    else {
        const userID = req.user.id;
        const Ticket = await fecth_Ticket(userID);
        return res.render('my_ticket.ejs', {username: req.user.username, Ticket: Ticket.concert_info, seatID: Ticket.seatID});
    }
});
export default router;