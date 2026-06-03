import Home from "../views/Home.vue"

const routes = [
    {path: "/", name: "Home", component: Home, meta: {requiresAuth: false}}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;