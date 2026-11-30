/*
Student ID: 26015839D, 26015388d
Student Name: Chui Chun Hei, Kwok Chun Lai
*/
import express from "express";
import { db, ObjectId } from "./db.js";
import passport from "passport";
import LocalStrategy from "passport-local";
import crypto from "crypto";

const router = express.Router();
const user = db.collection("users");

passport.use(new LocalStrategy(function verify(username, password, cb) {
  user.findOne({ username: username })
    .then(function(row) {
      if (!row) { return cb(null, false, { message: 'Incorrect username or password.' }); }

      const salt = row.salt?.buffer ? Buffer.from(row.salt.buffer) : row.salt;
      const storedHash = row.hashed_password?.buffer
        ? Buffer.from(row.hashed_password.buffer)
        : row.hashed_password;

      crypto.pbkdf2(password, salt, 310000, 32, 'sha256', function(err, hashedPassword) {
        if (err) { return cb(err); }
        if (
          !Buffer.isBuffer(storedHash) ||
          storedHash.length !== hashedPassword.length ||
          !crypto.timingSafeEqual(storedHash, hashedPassword)
        ) {
          return cb(null, false, { message: 'Incorrect username or password.' });
        }
        return cb(null, row);
      });
    })
    .catch(function(err) {
      return cb(err);
    });
}));

passport.serializeUser(function(user, cb) {
  process.nextTick(function() {
    cb(null, { id: user._id.toString(), username: user.username });
  });
});

passport.deserializeUser(function(user, cb) {
  process.nextTick(function() {
    return cb(null, user);
  });
});

router.get('/login', function(req, res, next) {
  res.render('login.ejs');
});

router.post('/login/password', passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/login'
}));

router.post('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

router.get('/status', (req, res) => {
  if (req.isAuthenticated()) {
    // Send safe, non-sensitive user data back to the client
    res.json({ isAuthenticated: true, user: { id: req.user.id, username: req.user.username } });
  } else {
    res.status(401).json({ isAuthenticated: false, user: null });
  }
});

export default router;

// async function fetch_user(username) {
//   const sql = 'SELECT * FROM users WHERE username = ?';
//   const [rows] = await pool.query(sql, [username]);

//   if (rows.length === 0) {
//     return null;
//   }

//   const row = rows[0];
//   return {
//     id: row.id,
//     username: row.username,
//     password: row.password,
//     role: row.role,
//     enabled: row.enabled,
//     created_at: row.created_at
//   };
// }

// async function validate_user(username, password){
//   const user = await fetch_user(username);
//     if (username == null || password == null || user == null || user.username == null){
//         return{
//             status:'not_found',
//         }
//     }
//     else if (password != user.password){
//         return{
//             status:'wrong_password',
//         }
//     }
//     else if (user.enabled == 0) {
//         return {
//             status: 'disabled', 
//             user: user 
//         };
//     }
//     else {
//         return {
//             status: 'success', 
//             user: user 
//         };
//     }
// }

// router.post('/login', async (req, res) => {
//   const { username, password } = req.body;
//   const result = await validate_user(username, password);

//   if (result.status === 'not_found' || result.status === 'wrong_password') {
//     res.status(401).json({
//       ok: false,
//       message: 'Incorrect username or password'
//     });
//     return;
//   }

//   if (result.status === 'disabled') {
//     res.status(401).json({
//       ok: false,
//       message: `User ${result.user.username} is currently disabled`
//     });
//     return;
//   }

//   if (result.status === 'success') {
//     const user = result.user;

//     req.session.logged = true;
//     req.session.username = user.username;
//     req.session.role = user.role;

//     res.json({
//       ok: true,
//       message: 'Login successful',
//       user: {
//         username: user.username,
//         role: user.role
//       }
//     });
//     return;
//   }

//   res.status(500).json({
//     ok: false,
//     message: 'Unknown error'
//   });
// });

// router.get('/me', async (req, res) => {
//     if (req.session.logged != true){
//         res.status(401).json({
//             ok: false,
//             message: "Unautorized"
//         });
//     }

//     let username = req.session.username;
//     let user = await fetch_user(req.session.username);
//     if (fetch_user(req.session.username) == null){
//             res.status(401).json({
//             ok: false,
//             message: "Unautorized"
//         });
//     } else if (fetch_user(req.session.username).enabled == 0){
//             res.status(401).json({
//             ok: false,
//             message: "Unautorized"
//         });
//     } else {
//         const userProfile = res.status(200).json({
//             ok: true,
//             user: {
//                 username: user.username,
//                 role: user.role,
//                 userid: user.id
//             }
//         });
//     }
// });

// router.get('/logout', (req, res) => {
//   req.session.destroy(() => {
//     res.json({
//       ok: true,
//       message: 'Logged out'
//     });
//   });
// });
