import express from 'express';
import { pool } from '../database.js';
import { authenticateToken } from '../jwt.js';

const router = express.Router();

/*
    deletes all posts from the database.
    - needs jwt token
    - apiurl: posts/all
    - body: {}
*/

router.delete('/all', authenticateToken, async (req, res) => {

    const result = await pool.query(
        `
        truncate table posts, post_likes
        restart identity
        `
    );

    res.status(200).json({
        success: true,
        data: result.rows
    });
    console.log(`Request processed: ${req.url}`);
})

/*
    deletes a single post from the database.
    - needs jwt token
    - apiurl: posts/post
    - body: { postid }
*/

router.delete('/post', authenticateToken, async (req, res) => {
    const { postid } = req.body;

    const result = await pool.query(
        `
        delete from posts
        where id = $1
        returning id
        `,
        [postid]
    );

    if(result.rowCount !== 1){
        return res.status(200).json({
            success: false,
            message: 'Post not found'
        });
    }

    res.status(200).json({
        success: true,
        data: result.rows
    });
    console.log(`Request processed: ${req.url}`);
});

/*
    adds a post to the database.
    - needs jwt token
    - apiurl: posts/createpost
    - body: { description }
*/

router.put('/createpost', authenticateToken, async (req, res) => {
    const { description } = req.body;
    const userid = req.user.userid;

    const result = await pool.query(
        `insert into posts(userid, description)
        values ($1, $2)
        returning *
        `,
        [userid, description]
    );

    res.status(200).json({
        success: true,
        data: result.rows
    })
    console.log(`Request processed: ${req.url}`);
})

/*
    updates a post in the database.
    - needs jwt token
    - apiurl: posts/updatepost
    - body: { postid, description }
*/

router.post('/updatepost', authenticateToken, async (req, res) => {
    const { postid, description } = req.body;

    const result = await pool.query(
        `update posts
            set description = $2
            where id = $1
            returning *
        `,
        [postid, description]
    );

    res.status(200).json({
        success: (result.rowCount > 0) ? true : false,
        data: result.rows
    })

    console.log(`Request processed: ${req.url}`);
})

/*
    get all posts from the database with user-specific parameters
    - needs jwt token
    - apiurl: posts/all
    - params: {}

    SQL query makes following changes to original posts table:
    - added users.username
    - added likes       (count of all likes on the post)
    - added user_liked  (true if user with the given id has liked the post)

    - table (id, userid, username, time_created, description, likes, user_liked)
*/

router.get('/all', authenticateToken, async (req, res) => {
    const userid = req.user.userid;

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
        order by l.postid desc
        ) likes on p.id = likes.postid
        order by p.time_created desc, p.id asc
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
    get a single post from the database with user-specific parameters
    - needs jwt token
    - apiurl: posts/post
    - params: { postid }
*/

router.get('/post', authenticateToken, async (req, res) => {
    const { postid } = req.query;
    const userid = req.user.userid;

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
        ) likes on p.id = likes.postid
        where p.id = $1
        order by p.id asc
        `,
        [postid, userid]
    );
    
    res.status(200).json({
        success: (result.rowCount == 1) ? true : false,
        data: result.rows
    })
    console.log(`Request processed: ${req.url}`);
});

/*
    adds or removes a like from a post
    - needs jwt token
    - apiurl: posts/updatelike
    - body: { postid, liked }
*/

router.post('/updatelike', authenticateToken, async (req, res) => {
    const { postid, liked } = req.body;
    const userid = req.user.userid;

    if(liked){
        await pool.query(
            `insert into post_likes(userid, postid)
            values($1, $2)
            on conflict do nothing`,
            [userid, postid]
        );
    }
    else{
        await pool.query(
            `delete from post_likes
            where userid = $1 and postid = $2
            returning *`,
            [userid, postid]
        );
    }

    res.status(200).json({
        success: true,
        postid: postid,
        liked: liked
    })

    console.log(`Request processed: ${req.url}`);
})

export default router;