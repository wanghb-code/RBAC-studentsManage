<template>
  <div>
    测试请求
    <button @click="login">登录</button>
    <!-- <button @click="getUserInfo">获取用户信息</button> -->
  </div>
</template>

<script lang='ts' setup>
import { reqLogin } from "@/api/user";

const login = ()=>{
  reqLogin({username:'admin',password:'admin'}).then(response=>{
    console.log(response);
    
  })
}
//
// import request from "@/utils/request";
// let token = ""

// const login = () => {
//   request({
//     url: "/login",
//     method: 'post',
//     data: {
//       username: 'admin',
//       password: 'admin'
//     }
//   }).then(response=>{
//     console.log('response',response);
//     token = response.data.token
//   })
// }

// const getUserInfo = ()=>{
//   request({
//     url: "/user/info",
//     method: 'get',
//     headers:{
//       token:token
//     }
//   }).then(response=>{
//     console.log('用户信息',response);
//   })
// }
</script>

<style  scoped>
</style>