<template>
  <div class="content">
    <div class="home-box">
      <nav-bar title="设备信息" left-arrow @on-click-left="onClickleft" />
      <van-search
        v-model="inputValue"
        class="inputSelector"
        @search="reSearch"
        placeholder="请输入用户姓名或手机号"
      />
    </div>

    <div class="device-list">
      <div v-if="!listData.length" class="empty-state">暂无设备数据</div>
      <div
        v-for="(item, index) in listData"
        :key="index"
        class="device-card"
      >
        <div class="device-card__top">
          <div class="device-card__avatar">{{ getInitial(item.userName) }}</div>
          <div class="device-card__info">
            <div class="device-card__name">{{ item.userName || '未知姓名' }}</div>
            <div class="device-card__meta">用户名：{{ item.loginName || '-' }}</div>
            <div class="device-card__dept">{{ item.deptName || '—' }}</div>
          </div>
          <span
            class="status-chip"
            :class="item.isOnline ? 'status-chip--online' : 'status-chip--offline'"
          >
            {{ item.isOnline ? '在线' : '离线' }}
          </span>
        </div>

        <div class="device-card__body">
          <div class="info-row info-row--single">
            <div class="info-cell">
              <span class="info-label">设备标识</span>
              <span class="info-value multiline">{{ item.deviceBiaoshi || '—' }}</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-cell">
              <span class="info-label">设备名称</span>
              <span class="info-value multiline">{{ item.deviceName || '—' }}</span>
            </div>
            <div class="info-cell">
              <span class="info-label">平台类型</span>
              <span class="info-value multiline">{{ platformLabel(item.platform) }}</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-cell">
              <span class="info-label">系统版本</span>
              <span class="info-value multiline">{{ item.osVersion || '—' }}</span>
            </div>
            <div class="info-cell">
              <span class="info-label">客户端版本</span>
              <span class="info-value multiline">{{ item.clientVersion || '—' }}</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-cell">
              <span class="info-label">客户端虚拟IP</span>
              <span class="info-value multiline">{{ item.deviceIp || '—' }}</span>
            </div>
            <div class="info-cell">
              <span class="info-label">接入IP</span>
              <span class="info-value multiline">{{ item.lastRealIp || '—' }}</span>
            </div>
          </div>

          <div class="info-row info-row--single">
            <div class="info-cell">
              <span class="info-label">上次登录时间</span>
              <span class="info-value multiline">{{ item.loginTime || '—' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Search } from 'vant';
import 'vant/lib/index.css';
import { getDeviceList } from '@/api/user';

export default {
  name: 'deviceVue',

  components: {
    [Search.name]: Search,
  },

  data() {
    return {
      inputValue: '',
      listData: [],
    };
  },

  methods: {
    onClickleft() {
      this.$router.push({
        path: '/home',
      });
    },
    reSearch() {
      getDeviceList({ name: this.inputValue }).then((res) => {
        this.listData = res.data || [];
      });
    },
    getInitial(name) {
      const text = name || '设备';
      return text.trim().charAt(0).toUpperCase();
    },
    platformLabel(code) {
      const map = {
        '0': 'Android',
        '1': 'iOS',
        '2': 'Windows',
        '3': 'macOS',
        '4': '其他',
      };
      const key = code !== undefined && code !== null ? code.toString() : '';
      return map[key] || '其他';
    },
  },
};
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

.device-list {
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

.device-card {
  position: relative;
  background: linear-gradient(130deg, #ffffff 0%, #f9fbff 60%, #eef3ff 100%);
  border-radius: 18px;
  padding: 18px;
  box-shadow: 0 18px 40px rgba(15, 76, 129, 0.12);
  border: 1px solid rgba(25, 86, 166, 0.12);
  overflow: hidden;
}

.device-card::before {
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

.device-card > * {
  position: relative;
  z-index: 1;
}

.device-card__top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.device-card__avatar {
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

.device-card__info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.device-card__name {
  font-size: 18px;
  font-weight: 600;
  color: #0f3057;
}

.device-card__meta {
  font-size: 13px;
  color: #6b7c9f;
}

.device-card__dept {
  font-size: 13px;
  color: #3b4c70;
}

.status-chip {
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-chip--online {
  background: rgba(73, 199, 143, 0.2);
  color: #138752;
}

.status-chip--offline {
  background: rgba(255, 134, 108, 0.2);
  color: #c4450f;
}

.device-card__body {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-row {
  display: flex;
  gap: 12px;
  flex-wrap: nowrap;
}

.info-row--single {
  flex-direction: column;
}

.info-cell {
  flex: 1 1 50%;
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