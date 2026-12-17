import { createRouter, createWebHistory } from 'vue-router';


import HomeView from '@/views/HomeView.vue';
import AddPostView from '@/views/AddPostView.vue';
import LoginView from '@/views/LoginView.vue';
import SignupView from '@/views/SignupView.vue';
import ContactUsView from '@/views/ContactUsView.vue';
import { post } from '@/utils/apiRequests';
import PostView from '@/views/PostView.vue';
import { useUserStore } from '@/stores/userStore';

const routes = [
  {
    path: '/',
    name: 'root',
    redirect: 'login'
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true }
  },
  {
    path: '/addPost',
    name: 'addPost',
    component: AddPostView,
    meta: { requiresAuth: true }
  },
  {
    path: '/post/:id',
    name: 'post',
    component: PostView,
    props: true,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignupView
  },
  {
    path: '/contactUs',
    name: 'contactUs',
    component: ContactUsView,
    meta: { requiresAuth: true }
  },
  {
      path: '/:pathMatch(.*)*',
      redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach(async (to) => {
  if(!to.name == "login" && !to.meta.requiresAuth){
      return true;
  }

  if(to.name == "login"){
    return true;
  }

  const response = await post('auth/authenticate', {});

  if (response.success && response.authenticated) {
    
    const userStore = useUserStore();
    const userData = response.data;
    userStore.setActiveUser(userData.userid, userData.email, userData.username);
    
    if(to.name == 'login'){
      router.push({name: 'home'});
    }

    return true;
  }

  router.push({name: 'login'});
});

export default router;