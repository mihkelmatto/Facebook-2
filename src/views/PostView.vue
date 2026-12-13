
<template>
    <Header />

    <main>
        <form @submit.prevent="handleSubmit">

            <p class="form-header">Post details</p>

            <div class="post-info" v-if="post">
                <p class="post-author">{{ post.username }}</p>
                <p class="post-date">{{ post.date }}</p>
            </div>

            <textarea v-if="post" v-model="input"></textarea>

            <div class="form-footer" v-if="post">
                <button
                    type="button"
                    class="button delete-button"
                    @click="deletePost">
                    Delete post
                </button>

                <button
                    type="submit"
                    class="button form-submit">
                    Save changes
                </button>

                <button
                    type="button"
                    class="button back-button"
                    @click="router.push({ name: 'home' })">
                    Back
                </button>
            </div>
        </form>
    </main>

    <Footer />
</template>

<script setup>
    import { ref, onMounted } from 'vue';
    import router from '@/router';

    import Header from '@/components/Header.vue';
    import Footer from '@/components/Footer.vue';

    import { post as postReq, del, get } from '@/utils/apiRequests';

    const input = ref("");

    const props = defineProps({
        id: { type: String, required: true }
    })

    const post = ref({});

    onMounted(async () => {
        await loadPost(props.id);
    })

    async function loadPost(id){
        const response = await get(
            "posts/post",
            { postid: id }
        );
        console.log(input.value)

        if(!response.success){
            router.push({ name: 'home' });
        }
        
        post.value = response.data[0];
        input.value = response.data[0].description;
        console.log(response.data);
    }

    async function handleSubmit(){

        const response = await postReq(
            'posts/updatepost',
            {
                postid: post.value.id,
                description: input.value
            }
        );
        console.log(input.value);
        console.log(response);

        if (!response.success) {
            console.log('Post update failed:', response.message);
            return;
        }

        console.log('Post updated');
        router.push({ name: 'home' });
    }

    async function deletePost(){

        const response = await del(
            'posts/post',
            { postid: post.value.id }
        );

        if (!response.success) {
            console.log('Post deletion failed:', response.message);
            return;
        }

        router.push({ name: 'home' });
    }
</script>

<style scoped>
    main{
        --button: hsl(210, 79%, 46%);
        --button-hover: hsl(210, 79%, 36%);
        --default-padding: 10px 20px;

        justify-content: center;

        form{
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;

            border: 1px solid var(--border-secondary);
            border-radius: 10px;

            background-color: var(--bg-content);
            width: min(680px, 90%);
            min-height: 500px;
        }

        .form-header{
            display: flex;
            align-items: center;
            justify-content: center;

            min-width: max-content;
            font-size: 35px;
            line-height: 2.5;
            font-weight: bold;
        }

        .post-info{
            width: 100%;
            padding: 5px 15px 10px;
            border-bottom: 1px solid var(--border-secondary);

            .post-author{
                font-weight: bold;
                font-size: 15px;
            }

            .post-date{
                font-size: 12px;
            }
        }

        textarea{
            resize: none;
            width: 100%;
            min-height: 300px;
            padding: 15px;

            border: none;
            background-color: transparent;
            color: var(--text-primary);
            font-size: 20px;
        }

        textarea:focus{
            outline: none;
        }

        textarea[readonly]{
            cursor: default;
        }

        .loading{
            padding: 30px;
        }

        .form-footer{
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 10px;

            min-height: 75px;
            width: 100%;
            padding: 10px;

            .button{
                min-height: 40px;
                padding: var(--default-padding);
                border: none;
                border-radius: 10px;
                cursor: pointer;
                font-size: 16px;
            }

            .form-submit{
                background-color: var(--button);
                color: white;
            }

            .form-submit:hover{
                background-color: var(--button-hover);
            }

            .delete-button{
                background-color: #b83232;
                color: white;
            }

            .delete-button:hover{
                background-color: #922626;
            }

            .back-button{
                background-color: var(--bg-content);
                border: 1px solid var(--border-secondary);
                color: var(--text-primary);
            }

            .button:hover{
                color: var(--text-hover);
            }
        }
    }
</style>