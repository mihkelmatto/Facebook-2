
<template>
    <Header />

    <main>
        <form @submit.prevent="handleSubmit">

            <p class="form-header">Post details</p>

            <div class="post-info" v-if="post">
                <p class="post-author">{{ post.username }}</p>
                <p class="post-date">{{ post.date }}</p>
            </div>

            <textarea
                v-if="post"
                id="text-input"
                name="description"
                v-model="description"
                :readonly="!canManage"
                placeholder="Post description">
            </textarea>

            <p v-else class="loading">Loading post...</p>

            <div class="form-footer" v-if="post">
                <button
                    v-if="canManage"
                    type="button"
                    class="button delete-button"
                    @click="deletePost">
                    Delete post
                </button>

                <button
                    v-if="canManage"
                    type="submit"
                    class="button form-submit">
                    Save changes
                </button>

                <button
                    type="button"
                    class="button back-button"
                    @click="router.push('/home')">
                    Back
                </button>
            </div>
        </form>
    </main>

    <Footer />
</template>

<script setup>
    import { ref, computed, onMounted } from 'vue';
    import { useRoute, useRouter } from 'vue-router';

    import Header from '@/components/Header.vue';
    import Footer from '@/components/Footer.vue';

    import { usePostsStore } from '@/stores/postsStore';
    import { useUserStore } from '@/stores/userStore';

    import { post as postRequest, del } from '@/utils/apiRequests';

    const route = useRoute();
    const router = useRouter();

    const postsStore = usePostsStore();
    const userStore = useUserStore();

    const post = ref(null);
    const description = ref('');

    const canManage = computed(() => {
        if (!post.value) {
            return false;
        }

        return (
            String(post.value.userid) === String(userStore.userid)
            || userStore.role === 'admin'
        );
    });

    onMounted(async () => {
        post.value = await postsStore.refreshPost(route.params.id);

        if (!post.value) {
            router.push('/home');
            return;
        }

        description.value = post.value.description;
    });

    async function handleSubmit(){
        if (!canManage.value) {
            return;
        }

        const response = await postRequest(
            'posts/updatepost',
            {
                postid: post.value.id,
                description: description.value
            }
        );

        if (!response.success) {
            console.log('Post update failed:', response.message);
            return;
        }

        await postsStore.refreshPosts();
        post.value = await postsStore.refreshPost(route.params.id);

        console.log('Post updated');
    }

    async function deletePost(){
        if (!canManage.value) {
            return;
        }

        const confirmed = window.confirm(
            'Are you sure you want to delete this post?'
        );

        if (!confirmed) {
            return;
        }

        const response = await del(
            'posts/post',
            { postid: post.value.id }
        );

        if (!response.success) {
            console.log('Post deletion failed:', response.message);
            return;
        }

        await postsStore.refreshPosts();
        router.push('/home');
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
