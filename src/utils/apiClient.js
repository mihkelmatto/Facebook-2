/*
    All get/update functions that will be needed in frontend.
    apiClient -> apiRequests -> server
*/

import { get, put, post } from "./apiRequests.js";

// const data = await updateUser("Severus Snape", "severus@gmail.com", "123");
// const data = await getUserData("severus@gmail.com", "123");
// const data = await updatePost(1, -1, "new description text");
// const data = await getPostsData();
// const data = await updateLikeData(1, 1, true);
// const data = await getLikeData(1, 1);

const data = await auth("severus@gmail.com", "123");

console.log(data);

async function auth(email, password){
    return await post(
        "AUTH",
        JSON.stringify({ email: email, password: password })
    );
}

async function getUserData(email, password){
    return await get(
        "USERDATA",
        JSON.stringify({ email: email, password: password })
    );
}

async function getPostsData(){
    return await get(
        "POSTSDATA",
        JSON.stringify({})
    );
}

async function getLikeData(userid, postid){
    return await get(
        "LIKEDATA",
        JSON.stringify({ userid, postid })
    );
}

/*
    if the email exists: update
    if the email is new: create
*/
async function updateUser(username, email, password){
    return await put(
        "USERDATA",
        JSON.stringify({
            username: username,
            email: email,
            password: password
        })
    );
}

/*
    required values by action (use -1 for missing values):
    - update:     id, description
    - new:        userid, description
*/

async function updatePost(id = -1, userid = -1, description){
    return await put(
        "POSTSDATA",
        JSON.stringify({
            id: id,
            userid: userid,
            description: description
        })
    );
}
/*
    can add or delete likes (based on liked = true/false)
*/
async function updateLikeData(userid, postid, liked){
    return await put(
        "LIKEDATA",
        JSON.stringify({
            userid: userid,
            postid: postid,
            liked: liked
        })
    );
}