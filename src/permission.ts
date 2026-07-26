//路由前置守卫
import router from "./router";
//引入大仓库
import pinia from "./store";
//引入用户小仓库
import useUserStore from "./store/modules/user";
const userStore = useUserStore(pinia)
//to ,from , next
router.beforeEach((to,_from,next)=>{
    //
    const user = userStore.user;
    if(user && user._id){
        //
        if(to.path == '/login'){
            next({path:'/'})
        }else{
            //没有next()直接卡死页面不加载，也不跳转
            next()
        }
    }else{
        //没有登录过
        if(to.path == '/login'){
            next()
        }else{
            next({path:'/login'})
        }
    }
})