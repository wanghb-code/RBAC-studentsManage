<template>
    <div>
        <app-header></app-header>
        <app-navbar></app-navbar>
        <app-main></app-main>
    </div>
</template>

<script lang='ts' setup>
import AppHeader from "@/components/AppHeader/index.vue";
import AppNavbar from "@/components/AppNavbar/index.vue";
import AppMain from "@/components/AppMain/index.vue";
</script>

<style scoped>
    .header{
        position: absolute;
        line-height: 50px;
        padding: 0;
        left: 0;
        right: 0;
        background-color: #2d3a4b;
    }

    .navbar{
        position: absolute;
        width: 230px;
        left: 0;
        top: 50px;
        bottom: 0;
        overflow-y: auto;
        background-color: #545c64;
    }
    .main{
        position: absolute;
        top: 50px;
        left: 230px;
        right: 0;
        bottom: 0;
        overflow-y: auto;
        padding: 20px;
        background-color: #fff;
    }
</style>