
const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      '/uusafe': {
        target: 'http://localhost:9800',  // 后端服务地址^^^1^^2^^
        changeOrigin: true,              // 启用跨域^^^1^^3^^
        pathRewrite: { '^/api': '' }     // 路径重写规则^^^1^^2^^
      }
    }
  }
})
