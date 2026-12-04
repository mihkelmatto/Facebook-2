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
        )

        for(let post of postsData.data){
            postsFormatted.value.push(await formatPost(post, activeUID));
        }

        console.log("postsStore refreshed");
    }

    async function refreshPost(postid){
        const postData = await get(
            "posts/post",
            { postid: postid }
        );

        if(!postData.success){
            console.log("postsStore: post refresh failed - database request");
            return;
        }

        const postIndex = postsFormatted.value.findIndex(post => post.id === postid);
        postsFormatted.value[postIndex] = await formatPost(postData);
    }

    async function formatPost(post){
        const postFormatted = {
            "id": post.id,
            "userimg": getUserImg(post.userid),
            "username": post.username,
            "date": formatDate(post.time_created),
            "description": post.description,
            "img": getPostImg(post.id),
            "liked": post.user_liked,
            "likecount": post.likes,
        };

        return postFormatted;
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