<template>
    <Header />
    <main>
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
    import { onMounted, ref } from 'vue';

    const postsStore = usePostsStore();
    const posts = ref(postsStore.postsFormatted);

    onMounted(async () => {
        await postsStore.init();
    })
</script>

<style scoped>

</style>