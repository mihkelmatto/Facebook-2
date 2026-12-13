<template>
    <Header />
    <main>
        <a href=""
        @click.prevent="deletePosts"
        >Delete all posts</a>
        <Post
            v-for="post in posts"
            :key="post.id"
            :post="post"/>
    </main>
    <Footer />
</template>

<script setup>
    import Footer from '@/components/Footer.vue';
    import Header from '@/components/Header.vue';
    import Post from '@/components/Post.vue';
    import { usePostsStore } from '@/stores/postsStore';
    import { del } from '@/utils/apiRequests';
    import { onMounted, ref } from 'vue';

    const postsStore = usePostsStore();
    const posts = ref(postsStore.postsFormatted);

    onMounted(async () => {
        await postsStore.refreshPosts();
    })

    async function deletePosts(){
        const response = await del('posts/all', {});
        console.log(response);
        window.location.reload();
    }
</script>

<style scoped>

</style>