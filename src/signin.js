/*
Student ID: 26015839D, 26015388d
Student Name: Chui Chun Hei, Kwok Chun Lai
*/
import express from "express";
import { db, ObjectId } from "./db.js";
import passport from "passport";
import LocalStrategy from "passport-local";
import crypto from "crypto";
import { openAsBlob } from "fs";
import formidable from 'formidable';
import fs from 'node:fs/promises';
const form = formidable({
    filter: ({ originalFilename }) => Boolean(originalFilename),
});
const router = express.Router();
const user = db.collection("users");

async function CreateAccount(username, password, email, ProfileImage) {
    
    const salt = crypto.randomBytes(16);
    
    crypto.pbkdf2(password, salt, 310000, 32, 'sha256', async function(err, hashedPassword) {
        if (err) {
            return next(err);
        }
        
        await user.insertOne({
            username,
            email : email,
            ProfileImage: ProfileImage,
            salt,
            hashed_password: hashedPassword
        });
    });


    return true;
}
router.post('/post', async (req,res)=>{
    const [fields, files] = await form.parse(req);
    const username = fields.username?.[0];
    const password = fields.password?.[0];
    const email = fields.email?.[0];
    const image = await files.image?.[0];
    let imageUrl = "";
    if (!image) {
        imageUrl = "";
    }
    else{
        const fileBuffer = await fs.readFile(image.filepath);
        const imageBase64 = fileBuffer.toString("base64");
        imageUrl = `data:${image.mimetype};base64,${imageBase64}`;
        console.log(imageUrl);
    }
    const signin = await CreateAccount(username, password, email, imageUrl);
    res.redirect('/login');
    
});
export default router;