<template>
    <div class="navbar">
        <el-menu 
        active-text-color="#ffd04b"
        background-color="#545c64"
        class="el-menu-vertical-demo"
        :router="true"
        :default-active="$route.path"
        :default-openeds="['/students']"
        text-color="#fff"
            >
            <Menu :menu-list="menuNodes"></Menu>
        </el-menu>
    </div>
</template>
<script setup lang="ts">
import Menu from "./menu/index.vue";
import menuList from "@/config/menuConfig.ts";
import type { MenuData } from "./types/types.ts";
import useUserStore from "@/store/modules/user.ts";
//
import { useRoute } from "vue-router";
const $route = useRoute()
const useStore = useUserStore()
//判断当前菜单是否在 当前登录的用户权限列表中存在
const hashAuth = (item: MenuData)=>{
    // 
    const {index, isPublic} = item;
    const menus = useStore.user.role?.menus;
    //
    const username = useStore.user.username;
    if (username == "admin" || isPublic || menus?.indexOf(index) != -1 ) {
        return true
    }else if(item.children){
        return !!item.children.find(child=>menus?.indexOf(child.index) !=-1)
    }else{
        return false
    }
};
//

let menuNodes:MenuData[] = [];
const getMenuNodes = () =>{
    menuList.forEach(item=>{
        if(!item.children){
            //
            if (hashAuth(item)) {
                //
                menuNodes.push(item)
            }
        }else{
            //
            let tempArr:any[] = [];
            item.children.forEach(i=>{
                if(hashAuth(i)){
                    tempArr.push(i)
                }
            })
            //
            let obj = {...item,children:tempArr}
            menuNodes.push(obj)
        }
    })
}
getMenuNodes()

</script>

<style scoped></style>