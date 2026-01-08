<template>
<div class="content">
    <div class="home-box">
    <nav-bar title="用户操作" left-arrow @on-click-left="onClickleft" />
    <van-search v-model="inputValue"  class="inputSelector" @search="reSearch"   placeholder="请输入用户姓名或手机号" />
  </div>
  <div class="user-list">
    <div v-if="!listData.length" class="empty-state">暂无用户数据</div>
    <div
      v-for="(item, index) in listData"
      :key="index"
      class="user-card"
    >
      <div class="user-card__top">
        <div class="user-card__avatar">{{ getInitial(item.userName || item.loginName) }}</div>
        <div class="user-card__info">
          <div class="user-card__name">{{ item.userName || '未知姓名' }}</div>
          <div class="user-card__meta">
            <span>用户名：{{ item.loginName || '-' }}</span>
          </div>
        </div>
        <span class="status-chip" :class="statusType(item.userStatus)">
          {{ statusLabel(item.userStatus) }}
        </span>
      </div>

      <div class="user-card__body">
        <div class="info-item">
          <span class="info-label">组织</span>
          <span class="info-value multiline">{{ item.deptName || '—' }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">手机号</span>
          <span class="info-value multiline">{{ item.phone || '—' }}</span>
        </div>
        
      </div>

      <div class="user-card__actions">
        <button
          v-if="item.userStatus === '1'"
          class="action-btn action-btn--danger action-btn--compact"
          @click="closeUser(item.loginName)"
        >
          禁用用户
        </button>
        <span v-else class="action-note">当前状态：{{ statusLabel(item.userStatus) }}</span>
      </div>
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
import {Search} from "vant";
import {Sticky} from "vant";
import { getUsers,updateUser } from '@/api/user';
import { Dialog } from "vant";




export default {
    data() {
    return {
      equipmentSelected: '',
      listData: [],
      password: '',
      passLogin: true,
      smsLogin: false,
      smsCode:'',
      countdown: 0,
      timer: null,
      inputValue:''
      
    }
  },
    
  components:{
    [Collapse.name]: Collapse,
    [CollapseItem.name]: CollapseItem,
    [Button.name]: Button,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Card.name]: Card,
    [Search.name]: Search,
    [Sticky.name]: Sticky,
    [Dialog.name]: Dialog,
  },
  
  
  name: "deviceVue",
  mounted() {
  },

  methods: {
    onClickleft:function(){
        this.$router.push({
            path: "/home",
        });
    },
    reSearch(){
      try {
        getUsers({name:this.inputValue}).then((res)=>{
          this.listData = res.data;
        })
      } catch (err) {
        console.error('登录失败:', err)
      }
    },
    getInitial(name) {
      if (!name) return '用';
      return name.toString().trim().charAt(0).toUpperCase() || '用';
    },
    statusLabel(status) {
      const map = { '1': '启用', '0': '禁用', '-1': '未激活' };
      return map[status] || '未知';
    },
    statusType(status) {
      if (status === '1') return 'status-chip--active';
      if (status === '0') return 'status-chip--disabled';
      if (status === '-1') return 'status-chip--pending';
      return 'status-chip--unknown';
    },
     closeUser(loginName){
      Dialog.confirm({
          title: '标题',
          message: '确认禁用用户？',
            })
          .then(() => {
              updateUser({loginName:loginName}).then((res)=>{
                if(res && res.code === 0){
                  console.log("操作成功")
                  this.reSearch();
                }else{
                  Dialog.alert({
                    message: "禁用失败,请联系管理员！"
                  });
                }
              }).catch(() => {
                Dialog.alert({
                    message: "操作异常,请联系管理员！"
                  });
              });
          });
    }
  },
  
}
</script>

<style lang="less" scoped>
.content {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #eef3ff 0%, #ffffff 40%, #f8fbff 100%);
}

.home-box {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-bottom-left-radius: 24px;
  border-bottom-right-radius: 24px;
  padding-bottom: 10px;
  box-shadow: 0 8px 24px rgba(15, 76, 129, 0.12);
}

.user-list {
  flex: 1;
  overflow-y: auto;
  padding: 18px 16px 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.empty-state {
  text-align: center;
  padding: 50px 0;
  color: #90a0c0;
  font-size: 14px;
}

.user-card {
  position: relative;
  background: linear-gradient(130deg, #ffffff 0%, #f9fbff 60%, #eef3ff 100%);
  border-radius: 18px;
  padding: 18px;
  box-shadow: 0 18px 40px rgba(15, 76, 129, 0.12);
  border: 1px solid rgba(25, 86, 166, 0.12);
  overflow: hidden;
}

.user-card::before {
  content: '';
  position: absolute;
  right: -35px;
  top: -35px;
  width: 120px;
  height: 120px;
  background: rgba(25, 137, 250, 0.08);
  border-radius: 50%;
  z-index: 0;
}

.user-card > * {
  position: relative;
  z-index: 1;
}

.user-card__top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-card__avatar {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: linear-gradient(150deg, #3da5ff, #005bea);
  color: #fff;
  font-size: 20px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
}

.user-card__info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.user-card__name {
  font-size: 18px;
  font-weight: 600;
  color: #0f3057;
}

.user-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 13px;
  color: #6b7c9f;
}

.user-card__dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #6b7c9f;
  align-self: center;
}

.status-chip {
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-chip--active {
  background: rgba(73, 199, 143, 0.2);
  color: #138752;
}

.status-chip--disabled {
  background: rgba(255, 134, 108, 0.2);
  color: #c4450f;
}

.status-chip--pending {
  background: rgba(255, 208, 70, 0.2);
  color: #9d6b00;
}

.status-chip--unknown {
  background: rgba(145, 158, 171, 0.25);
  color: #4f5b67;
}

.user-card__body {
  margin-top: 14px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 600px) {
  .user-card__body {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .info-item--wide {
    grid-column: span 2;
  }
}

.info-item {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(25, 137, 250, 0.12);
  border-radius: 14px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
}

.info-label {
  font-size: 12px;
  letter-spacing: 0.08em;
  color: #7c8db5;
  text-transform: uppercase;
}

.info-value {
  margin-top: 6px;
  font-size: 15px;
  color: #152238;
}

.user-card__actions {
  margin-top: 10px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.action-btn {
  border: none;
  border-radius: 999px;
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.action-btn--compact {
  padding: 4px 14px;
  font-size: 12px;
}

.action-btn--danger {
  background: linear-gradient(120deg, #ff7b6e, #ff4d4d);
  color: #fff;
}

.action-btn:hover {
  opacity: 0.9;
}

.action-note {
  font-size: 13px;
  color: #7b8ca8;
}

.multiline {
  white-space: normal;
  word-break: break-all;
}

.inputSelector {
  width: calc(100% - 20px);
  margin: 10px auto 0;
  border-radius: 14px;
  overflow: hidden;
}

:deep(.inputSelector .van-field__control) {
  text-align: left;
}

.toolLine {
  display: none;
}

</style>