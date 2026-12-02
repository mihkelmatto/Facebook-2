import { initDatabase, pool } from './database.js';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import * as argon2 from 'argon2';

const app = express(); 

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));

await startServer();

async function startServer(){
    try{
        await initDatabase();

        app.listen(3000, () =>{
            console.log("server listening on port 3000");
        });
    }
    catch(error){
        console.error("Server startup failed: ", error);
        process.exit(1);
    }
}

/*
    action: "deleteall" : delete all posts from database
    action: "deletepost": delete a specific post from database
*/

app.post('/api/postsdata', async (req, res) => {

    const { action, postid } = req.body;

    const response = {
        success: false,
        data: []
    };

    if(action == "deleteall"){
        const result = await pool.query(
            `
            truncate table posts, post_likes
            restart identity
            `
        );

        response.success = true;
    }
    else if(action == "deletepost"){
        const result = await pool.query(
            `
            delete from posts
            where id = $1
            `,
            [postid]
        );
        response.success = true;
        response.data = result.rows;
    }

    res.status(200).json(response);
    console.log(`Request processed: ${req.url}`);
});

/*
    Authenticates an existing user
*/

app.post('/api/auth', async (req, res) => {
    const { email, password } = req.body;

    const result = await pool.query(
        `
        select * from users
        where email = $1
        `,
        [email]
    );

    const response = {
        authenticated: false
    };

    if(result.rowCount === 1){
        const oldHash = result.rows[0].password;
        const valid = await argon2.verify(oldHash, password);

        if(valid){
            response.authenticated = true;
        }
    }

    res.status(200).json({
        success: true,
        data: response
    })
    console.log(`Request processed: ${req.url}`);
});

/*
    Updates or creates a user
    - if email exists: update
    - else: create
*/

app.put('/api/userdata', async (req, res) => {
    const {email, username, password} = req.body;
    const hashedPassword = await argon2.hash(password);

    const result = await pool.query(
        `insert into users(email, username, password)
        values ($1, $2, $3)
        on conflict (email)
        do update set
            username = EXCLUDED.username,
            password = EXCLUDED.password
        returning *
        `,
        [email, username, hashedPassword]
    );

    res.status(200).json({
        success: true,
        data: result.rows
    })

    console.log(`Request processed: ${req.url}`);
})

/*
    Updates or creates a post
    
    required values by action (use -1 for missing values):
    - update:     id, description
    - new:        userid, description
*/

app.put('/api/postsdata', async (req, res) => {
    const { id, userid, description } = req.body;

    let result = {};
    // new post
    if(id === -1){
        result = await pool.query(
            `insert into posts(userid, description)
            values ($1, $2)
            returning *
            `,
            [userid, description]
        );
    }
    // update post
    else{
        result = await pool.query(
            `update posts
                set description = $2
                where id = $1
                returning *
            `,
            [id, description]
        );
    }

    res.status(200).json({
        success: true,
        data: result.rows
    })

    console.log(`Request processed: ${req.url}`);
})

/*
    Adds or removes a like based on liked = true / false
*/

app.put('/api/likedata', async (req, res) => {
    const { userid, postid, liked } = req.body;

    const response = {
        success: false,
        postid: postid,
        liked: liked
    };

    let result = {};

    if(liked){
        result = await pool.query(
            `insert into post_likes(userid, postid)
            values($1, $2)
            on conflict do nothing`,
            [userid, postid]
        );
        response.success = true;
    }
    else{
        result = await pool.query(
            `delete from post_likes
            where userid = $1 and postid = $2
            returning *`,
            [userid, postid]
        );
        response.success = true;
    }

    res.status(200).json(response)

    console.log(`Request processed: ${req.url}`);
})

/*
    finds userdata based on email
*/

app.get('/api/userdata', async (req, res) => {
    const { email } = req.query;

    const result = await pool.query(
        `SELECT * FROM users
            where email = $1`,
        [email]
    );

    res.status(200).json({
        success: true,
        data: result.rows[0]
    })
    console.log(`Request processed: ${req.url}`);
});

/*
    finds all posts's data
    - SQL query makes following changes to original posts table:
        - added users.username
        - added likes       (count of all likes on the post)
        - added user_liked  (true if user with the given id has liked the post)

    - table (id, userid, username, time_created, description, likes, user_liked)
*/

app.get('/api/postsdata', async (req, res) => {
    const { userid } = req.query;

    const result = await pool.query(
        `
        select
            p.id, u.id as userid, u.username, p.time_created,
            p.description,
            coalesce(likes.likes, 0)::integer as likes,
            coalesce(likes.user_liked, false) as user_liked
        from posts p
        left join users u on p.userid = u.id
        left join (
        select
            l.postid,
            count(l.userid) as likes,
            bool_or(l.userid = $1) as user_liked
        from post_likes l
        group by l.postid
        order by l.postid asc
        ) likes on p.id = likes.postid
        `,
        [userid]
    );

    res.status(200).json({
        success: true,
        data: result.rows
    })
    console.log(`Request processed: ${req.url}`);
});

/*
    Finds the data of a specific post
*/

app.get('/api/postdata', async (req, res) => {
    const { postid, userid } = req.query;

    const result = await pool.query(
        `
        select
            p.id, u.username, p.time_created,
            p.description,
            coalesce(likes.likes, 0) as likes,
            coalesce(likes.user_liked, false) as user_liked
        from posts p
        left join users u on p.userid = u.id
        left join (
        select
            l.postid,
            count(l.userid) as likes,
            bool_or(l.userid = $2) as user_liked
        from post_likes l
        group by l.postid
        order by l.postid asc
        ) likes on p.id = likes.postid
        where p.id = $1
        `,
        [postid, userid]
    );

    res.status(200).json({
        success: true,
        data: result.rows
    })
    console.log(`Request processed: ${req.url}`);
});