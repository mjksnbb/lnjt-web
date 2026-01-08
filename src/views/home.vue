<template>
<div class="content">
  <div class="home-box">
    <div style="padding-left: 15px;padding-top: 20px;height: 100%;font-size: 6vw;">首页</div>
  <div style="margin-top:-85vh">

  <van-row>
    <van-col @click="toUser" span="5">
      <div>
        <img src="@/assets/images/yibiaoshuju.png" style="height: 60%;width: 60%"/>
        <div style="font-size:10px">用户管理</div>
      </div>
    </van-col>
    <van-col @click="toDevice" span="5">
      <div>
        <img src="@/assets/images/beipinbeijian.png" style="height: 60%;width: 60%"/>
        <div style="font-size:10px">设备管理</div>
      </div>
    </van-col>
  </van-row>

  </div>
    </div>  
</div>
</template>

<script>
import { Button } from 'vant';
import 'vant/lib/index.css';
import { Grid, GridItem } from 'vant';
import { Collapse, CollapseItem } from 'vant';
import { Card } from 'vant';  
import { Dialog } from "vant";
import { Col, Row } from 'vant';





export default {
  components:{
    [Collapse.name]: Collapse,
    [CollapseItem.name]: CollapseItem,
    [Button.name]: Button,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Card.name]: Card,
    [Dialog.name]: Dialog,
    [Col.name]: Col,
    [Row.name]: Row,
  },
  
  name: "homeVue",
  methods: {
    toUser: function() {
        this.$router.push({
            path: "/user",
        });
    },
    toDevice: function() {
        this.$router.push({
            path: "/device",
        });
    }
    
  },

};
</script>

<style lang="less" scoped>
.box {
  width: 100px;
  height: 100px;
  margin: 50px;
  background: v-bind("color");
}
.content {
    height: 100vh;
    flex: 1;
    background-image: url('@/assets/images/shouyebeijing.png');
    background-repeat: no-repeat;
    background-position: center;
    width: 100%;
    background-size: cover;
    flex-direction: column;
    display: flex;
    }

.content ::-webkit-scrollbar{
  display: none;
}

.entry-btn-container {
    position: relative;
    overflow: hidder;
    border-radius: 8px;
    display: flex;
    width: 64px;
    height: 64px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: cornflowerblue;
    color: white;
    //color:rgb(242, 245, 250);
    border: none;
    /* background-color: #7998e6; */
}
.home-box{
    padding-left: 10px;
    padding-top: 15px;
    padding-bottom: 15px;
    padding-right: 10px;
    height: 100%;
}

:deep(.grid-item .van-grid-item__content){
  // background-color: rgb(248, 250, 253) !important;
  //background-color: rgb(255, 255, 255) !important;
  padding: 0;
  padding: 0;
  margin-top: 2vw;
}

.title{
  font-size: 13px;
  word-spacing: 1px;
}

.van_card{
  background-image: url('@/assets/images/shebeiguanlibeijing.png');
  background-size: 100%;
  background-repeat: no-repeat;
  background-color: rgb(247, 249, 252);
  margin-top: 15px;
}

.bgImg{
  width: 100%;
}

.chanxian{
  width: 100%;
  //width: 70%;
  height: auto;
  display: flex;
  //justify-content: space-between;
  //gap: 5px;
  margin-top: 8px;
}

.text {
  position: absolute;
  top: 15px;
  left: 15px;
  z-index: 1;
  font-size: 14px;
}

.text1 {
  position: absolute;
  top: 15px;
  left: 38%;
  z-index: 1;
  font-size: 14px;
}

.text2 {
  position: absolute;
  top: 15px;
  left: 71%;
  z-index: 1;
  font-size: 14px;
}

.car{
  width:100px;
  height:20%
}

</style>