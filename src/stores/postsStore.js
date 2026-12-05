
import { defineStore } from "pinia";
import { useUserStore } from "./userStore";
import { getPostImg, getUserImg } from "@/config";
import { ref } from "vue";
import { get } from "@/utils/apiRequests";

export const usePostsStore = defineStore('posts', setup);

function setup(){
    const userStore = useUserStore();
    const postsFormatted = ref([]);

    async function init(){
        await refreshPosts();
        console.log("postsStore initialized");
    }

    function clear(){
        postsFormatted.value.length = 0;
    }

    async function refreshPosts(){
        const activeUID = userStore.userid;
        postsFormatted.value.length = 0;

        const postsData = await get(
            "posts/all",
            { userid: activeUID }
        );

        if (!postsData.success) {
            console.log("postsStore: failed to load posts");
            return;
        }

        for(let post of postsData.data){
            postsFormatted.value.push(await formatPost(post));
        }

        console.log("postsStore refreshed");
    }

    async function refreshPost(postid){
        const postData = await get(
            "posts/post",
            { postid: postid }
        );

        if(!postData.success || !postData.data.length){
            console.log("postsStore: post refresh failed");
            return null;
        }

        const formattedPost = await formatPost(postData.data[0]);

        const postIndex = postsFormatted.value.findIndex(
            post => String(post.id) === String(postid)
        );

        if(postIndex !== -1){
            postsFormatted.value[postIndex] = formattedPost;
        }

        return formattedPost;
    }

    async function formatPost(post){
        return {
            id: post.id,
            userid: post.userid,
            userimg: getUserImg(post.userid),
            username: post.username,
            date: formatDate(post.time_created),
            description: post.description,
            img: getPostImg(post.id),
            liked: post.user_liked,
            likecount: post.likes,
        };
    }

    /*
        Returns a date in following format:
        - locale: en-GB
        - 21 October 2026 at 14:45
    */

    function formatDate(timestamp){
        return new Date(timestamp).toLocaleString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });
    }

    return {
        init, clear,
        refreshPosts, refreshPost,
        postsFormatted
    };
}
