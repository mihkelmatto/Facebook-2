<template>
    <header>
        <nav class="navbar">
            <ul>
                <li><RouterLink to="home">Home</RouterLink></li>
                <li><RouterLink to="addPost">Add Post</RouterLink></li>
                <li><RouterLink to="contactUs">Contact Us</RouterLink></li>
            </ul>

            <div class="profile-dropdown" :class="{ active: dropdownActive }">
                <a class="dropdown-button" :class="{ active: dropdownActive }"
                    @click.prevent="dropdownActive = !dropdownActive"
                >
                    <img class="profileimg" :src="userStore.userImg">
                </a>
                <div class="dropdown-content">
                    <a>{{ userStore.username }}</a>
                    <a>{{ userStore.email }}</a>
                    <a id="logout" @click.prevent="logout">logout</a>
                </div>
            </div>
        </nav>
    </header>
</template>

<script setup>
    import { onBeforeMount, ref } from 'vue';
    import { RouterLink } from 'vue-router';
    import router from '@/router';
    import { useUserStore } from '@/stores/userStore';
    import { usePostsStore } from '@/stores/postsStore';
    import { post } from '@/utils/apiRequests';

    const userStore = useUserStore();
    const postsStore = usePostsStore();

    const dropdownActive = ref(false);

    async function logout(){
        userStore.clear();
        postsStore.clear();
        await post('auth/logout', {});

        console.log("logging out");
        router.push("login");
    }
</script>


<style scoped>
    header{
        z-index: 1;
        height: var(--header-height);
        border-bottom: 1px solid var(--border-primary);
        width: 100%;

        background-color: var(--bg-header);

        .navbar{
            display: flex;
            flex-direction: row;
                
            font-size: 20px;
            height: 100%;
    
            a{
                display: block;
                color: var(--text-primary);
            }
            a:hover{
                background-color: hsl(0, 0%, 10%);
                color: var(--text-hover);
            }
            a.active{
                color: var(--text-active);
            }
    
            > ul{
                display: flex;
                flex-direction: row;
                justify-content: left;
                align-items: center;
                
                flex-grow: 1;
                height: 100%;
    
                list-style-type: none;
                margin: 0px;
                padding: 0px;
    
                > li{
                    flex: 0 1 175px;
                    min-width: max-content;
                    display: block;
    
                    height: 100%;
    
                    > a{
                        display: flex;
                        align-items: center;
                        justify-content: center;
    
                        width: 100%;
                        height: 100%;
                    }
                }
            }
    
            .profile-dropdown{
                position: relative;
                flex: 0 0 var(--header-height);
    
                width: var(--header-height);
                height: 100%;
    
                cursor: pointer;
    
                > .dropdown-button{
                    display: flex;
                    align-items: center;
                    justify-content: center;
    
                    height: 100%;
                    aspect-ratio: 1 / 1;           
    
                    > img{
                        height: 80%;
                        aspect-ratio: 1 / 1;
                        border-radius: 50%;
                    }
                }
    
                .dropdown-content{
                    display: none;
                    position: absolute;
                    top: 100%;
                    right: 3px;
    
                    width: min(250px, 70vw);
                    min-width: 100%;
                    
                    background-color: var(--bg-header);
                    border-bottom: 2px solid var(--border-primary);
    
                    > a{ 
                        display: flex;
                        align-items: center;
                        justify-content: center;
    
                        min-height: var(--header-height);
                        padding: 5px 10px;
    
                        overflow-wrap: anywhere;
                    }
                }
            }
    
            .profile-dropdown.active .dropdown-content{
                display: block;
            }
        }
    }
</style>