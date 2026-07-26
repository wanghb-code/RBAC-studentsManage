import { createApp } from 'vue'
import ElementPlus from "element-plus";
import App from "./App.vue";
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import router from "./router/index.ts";
import pinia from "./store/index.ts";
const app = createApp(App)
for(const [key, component] of Object.entries(ElementPlusIconsVue)){
    app.component(key,component)
}
import "./permission.ts";
app.use(ElementPlus)
app.use(router)
app.use(pinia)
// import axios from "axios";

// axios({
//     url:"/mock/login",
//     method:'post',
//     data:{
//         username:'admin',
//         password:'admin'
//     }
// }).then(res=>{
//     console.log('res',res);
    
// })


app.mount('#app')
