<template>
    <div>
        <template v-for="(item, index) in menuList" :key="item.index">
            <el-menu-item :index="item.index" v-if="!item.children">
                <template #title>
                    <el-icon>
                        <component :is="item.icon" />
                    </el-icon>
                    <span>{{ item.title }}</span>
                </template>
            </el-menu-item>
            <el-sub-menu :index="item.index" v-if="item.children">
                <template #title>
                    <el-icon>
                        <component :is="item.icon" />
                    </el-icon>
                    <span>学员</span>
                </template>
                <Menu :menu-list="item.children"></Menu>
            </el-sub-menu>
        </template>
    </div>
</template>
<script lang="ts">
import menuList from '@/config/menuConfig';


export default {
    name: 'Menu',//
    props: ["menuList"],///
}
</script>