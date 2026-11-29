import express from "express";
import { db, ObjectId } from "./db.js";
import passport from "passport";
import LocalStrategy from "passport-local";
import crypto from "crypto";
import { openAsBlob } from "fs";

const router = express.Router();
const user = db.collection("users");

async function CreateAccount(username, password) {
    
    const salt = crypto.randomBytes(16);
    
    crypto.pbkdf2(password, salt, 310000, 32, 'sha256', async function(err, hashedPassword) {
        if (err) {
            return next(err);
        }
        
        await user.insertOne({
            username,
            salt,
            hashed_password: hashedPassword
        });
    });
    return true;
}

router.post('/post', async (req,res)=>{
    const {username, password} = req.body;
    const signin = await CreateAccount(username, password);
    console.log(signin);
});
export default router;