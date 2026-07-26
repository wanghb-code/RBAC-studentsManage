// vite.config.ts
import {loadEnv,type ConfigEnv, type UserConfigExport} from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteMockServe } from 'vite-plugin-mock'
import path from 'path'
export default ({command,mode}:ConfigEnv):UserConfigExport=>{
 let env = loadEnv(mode,process.cwd())
 
  return {
      plugins: [
        vue(),
        viteMockServe({
          localEnabled: command === 'serve',
        }),
      ],
      resolve: {
          alias: {
              "@": path.resolve("./src") // 相对路径别名配置，使用 @ 代替 src
          }
      },
      server:{
        proxy:{
          //
          [env.VITE_APP_BASE_API]:{
            target:env.VITE_APP_SERVICE_URL,
            //
            changeOrigin:true,
            //
            rewrite:(path)=>path.replace(/^\/dev-api/,"")
          }
        }
      }
  }
}
