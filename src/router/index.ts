import { createRouter,createWebHistory } from "vue-router";
//创建路由对象
let router= createRouter({
    //路由模式
    history:createWebHistory(),
    routes:[
        {
            path:"/login",
            name:'login',
            component:()=>import("@/views/login/index.vue")
        },
       {
            path:"/",
            name:'layout',
            component:()=>import("@/views/layout/index.vue")
        },
        {
            path:"/404",
            name:'404',
            component:()=>import("@/views/404/index.vue")
        },
        {
            path:'/:pathMatch(.*)*',
            redirect:'/404'
        }
    ]
})
export default router