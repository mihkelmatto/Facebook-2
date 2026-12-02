import { defineStore } from "pinia";
import { useUserStore } from "./userStore";
import { getPostImg, getUserImg } from "@/config";
import { ref } from "vue";
import { getLikeData, getPostsData } from "@/utils/apiClient";


export const usePostsStore = defineStore('posts', setup);

function setup(){
    const userStore = useUserStore();

    const postsFormatted = ref([]);
    const initialized = ref(false);

    async function init(){
        await refresh();
        initialized.value = true;
        console.log("postsStore initialized");
    }

    async function refresh(){
        const activeUID = userStore.id;
        postsFormatted.value.length = 0;
        
        const postsData = await getPostsData();

        for(let post of postsData.data){
            postsFormatted.value.push(await formatPost(post, activeUID));
        }

        if(initialized.value) console.log("postsStore refreshed");
    }

    async function formatPost(post, activeUID){
        const likeData = await getLikeData(activeUID, post.id);

        console.log(likeData);

        const postFormatted = {
            "id": post.id,
            "userimg": getUserImg(post.userid),
            "username": post.username,
            "date": formatDate(post.time_created),
            "description": post.description,
            "img": getPostImg(post.id),
            "liked": likeData.isLiked,
            "likecount": likeData.likes,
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
        init, initialized, refresh,
        postsFormatted
    };
}