/*
    All get/update functions that will be needed in frontend.
    apiClient -> apiRequests -> server
*/

import { get, put, post } from "./apiRequests.js";
/*
const data = await updateLikeData(1, 1, true);
const data = await getPost(1, 3);
const data = await deletePost(1);
const data = await deletePosts();
const data = await auth("severus@gmail.com", "123");
const data = await updatePost(-1, 1, "post2");
const data = await getUserData("severus@gmail.com");
const data = await updateUser("Albus Percival Wulfric Brian Dumbledore", "albus@gmail.com", "123");

const data = await getPostsData(3);
console.log(data);
*/


export async function auth(email, password){
    return await post(
        "AUTH",
        { email: email, password: password }
    );
}

export async function deletePost(postid){
    return await post(
        "POSTSDATA",
        {action: "deletepost", postid: postid}
    );
}

export async function deletePosts(){
    return await post(
        "POSTSDATA",
        { action: "deleteall"}
    );
}

export async function getPostData(postid, userid){
    return await get(
        "POSTDATA",
        { postid: postid, userid: userid }
    );
}

export async function getUserData(email){
    return await get(
        "USERDATA",
        { email: email }
    );
}

export async function getPostsData(userid){
    return await get(
        "POSTSDATA",
        { userid: userid }
    );
}

export async function updateUser(email, username, password){
    return await put(
        "USERDATA",
        {
            email: email,
            username: username,
            password: password
        }
    );
}

export async function updatePost(id = -1, userid = -1, description){
    return await put(
        "POSTSDATA",
        {
            id: id,
            userid: userid,
            description: description
        }
    );
}

export async function updateLikeData(userid, postid, liked){
    return await put(
        "LIKEDATA",
        {
            userid: userid,
            postid: postid,
            liked: liked
        }
    );
}