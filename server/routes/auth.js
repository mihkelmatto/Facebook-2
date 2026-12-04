import express from 'express';
import * as argon2 from 'argon2';
import { pool } from '../database.js';
import { authenticateToken, clearJWT, cookieOptions, generateJWT } from '../jwt.js';

const router = express.Router();

/*
    Authenticates a user with a JWT token and sends back usedata
    - needs jwt token
    - apiurl: auth/authenticate
    - body: {}
*/

router.post('/authenticate', authenticateToken, async (req, res) => {
    const userid = req.user.userid;

    const result = await pool.query(
        `SELECT id, email, username
         FROM users
         WHERE id = $1`,
        [userid]
    );

    if(result.rowCount !== 1){
        return res.status(200).json({
            success: false,
            authenticated: false,
            message: "User not found",
            data: {}
        })
    }

    const user = result.rows[0];

    res.status(200).json({
        success: true,
        authenticated: true,
        message: "Authentication successful",
        data: {
            userid: user.id,
            email: user.email,
            username: user.username
        }
    });
    console.log(`Request processed: ${req.url}`);
})

/*
    Authenticates a user with email, password and sends back userdata, JWT token
    - apiurl: auth/login
    - body: { email, password }
*/

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const result = await pool.query(
        `
        select * from users
        where email = $1
        `,
        [email]
    );

    if(result.rowCount !== 1){
        return res.status(200).json({
            success: false,
            authenticated: false,
            message: "User not found",
            data: {}
        })
    }

    const user = result.rows[0];

    const valid = await argon2.verify(
        user.password,
        password
    );

    if(!valid){
        return res.status(200).json({
            success: false,
            authenticated: false,
            message: "Invalid credentials",
            data: {}
        });
    }

    const token = generateJWT(user.id);
    res.cookie("accessToken", token, cookieOptions);

    res.status(200).json({
        success: true,
        authenticated: true,
        message: "Authentication successful",
        data: {
            userid: user.id,
            email: user.email,
            username: user.username
        }
    });

    console.log(`Request processed: ${req.url}`);
});

/*
    Adds a user to the database and returns userdata, JWT token
    - apiurl: auth/register
    - body: { email, username, password }
*/

router.post('/register', async (req, res) => {
    const {email, username, password} = req.body;
    const hashedPassword = await argon2.hash(password);

    const result = await pool.query(
        `insert into users(email, username, password)
        values ($1, $2, $3)
        on conflict (email)
        do nothing
        returning *
        `,
        [email, username, hashedPassword]
    );

    if(result.rowCount !== 1){
        return res.status(200).json({
            success: false,
            authenticated: false,
            message: "User already exists",
            data: {}
        })
    }

    const user = result.rows[0];
    const token = generateJWT(user.id);
    res.cookie("accessToken", token, cookieOptions);

    res.status(200).json({
        success: true,
        authenticated: true,
        message: "Authentication sucessful",
        data: {
            userid: user.id,
            email: user.email,
            username: user.username
        }
    });

    console.log(`Request processed: ${req.url}`);
})

/*
    Makes the user's JWT token invalid
    - apiurl: auth/logout
    - body: {}
*/

router.post('/logout', (req, res) => {
    clearJWT(res);

    res.status(200).json({
        success: true,
        authenticated: false
    })
})

export default router;