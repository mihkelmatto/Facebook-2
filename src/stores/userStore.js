
import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore('user', () => {
    const userid = ref(null);
    const email = ref("");
    const username = ref("");
    const userImg = ref("");
    const role = ref("user");

    function setActiveUser(newUserID, newEmail, newUsername, newRole = "user") {
        userid.value = newUserID;
        email.value = newEmail;
        username.value = newUsername;
        role.value = newRole;
    }

    function clear() {
        userid.value = null;
        email.value = "";
        username.value = "";
        userImg.value = "";
        role.value = "user";
    }

    return {
        userid,
        email,
        username,
        userImg,
        role,
        setActiveUser,
        clear
    };
});
