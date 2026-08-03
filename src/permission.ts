//路由前置守卫
import router from "./router";
//引入大仓库
import pinia from "./store";
//引入用户小仓库
import useUserStore from "./store/modules/user";
const userStore = useUserStore(pinia)
//to ,from , next
router.beforeEach((to,_from)=>{
    //
    const user = userStore.user;
    const userMenus = user.role?.menus;
    if(user && user._id){
        //
        if(to.path == '/login'){
            return{path:'/'}
        }else{
            //非登陆页面
            //判断将要前往的路由地址，是否在用户的权限列表中不存在
            if(user.username !="admin"&& to.path !="/home" && !to.path.includes("/student/update") &&userMenus?.indexOf(to.path) == -1){
                return "/";
            }
            //如果存在就正常前往页面
            return 
        }
    }else{
        //没有登录过
        if(to.path == '/login'){
            return 
        }else{
            return {path:'/login'}
        }
    }
})