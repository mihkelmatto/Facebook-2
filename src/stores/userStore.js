import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { getUserImg } from "@/config";

export const useUserStore = defineStore('user', setup);

function setup(){
    const userid = ref(-1);
    const email = ref("");
    const username = ref("");
    const userImg = computed(() => getUserImg(userid.value));

    console.log(userImg.value);
    console.log("userStore initialized");

    function setActiveUser(newUserID, newEmail, newUsername){
        userid.value = newUserID;
        email.value = newEmail;
        username.value = newUsername;
        console.log("UserStore: Active user set to: " + userid.value);
    }

    function clearActiveUser(){
        userid.value = -1;
        username.value = "";
        email.value = "";
    }

    return {
        userid, username, email, userImg,
        setActiveUser, clearActiveUser
    };
}