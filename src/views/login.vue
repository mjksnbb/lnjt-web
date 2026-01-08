<template>
 <div class="loginContainer">
    <div class="login-header">
      <div class="subtitle">岭南安全基座</div>
    </div>
    <div class="logo-wrapper">
      <img src="@/assets/lingnan.png" alt="岭南集团logo" class="logo-image" />
    </div>
    
    
    
    <div v-if="passLogin" class="form-container">
      <van-field
        autocomplete="new-password"
        v-model="account"
        label="账号"
        placeholder="请输入账号"
        class="custom-field"
      />
      <van-field
        autocomplete="new-password"
        v-model="password"
        :type="showPassword ? 'text' : 'password'"
        :right-icon="showPassword ? 'eye-o' : 'closed-eye'"
        label="密码"
        placeholder="请输入密码"
        class="custom-field"
        @click-right-icon="showPassword = !showPassword"
      />
    </div>

    <div v-if="smsLogin" class="form-container">
      <van-field
        v-model="phone"
        label="手机号"
        placeholder="请输入手机号"
        class="custom-field"
        :rules="[{ required: true, pattern: /^1[3-9]\d{9}$/, message: '请输入正确手机号' }]"
      />
      <van-field
      autocomplete="new-password"
        v-model="smsCode"
        label="验证码"
        placeholder="请输入验证码"
        class="custom-field"
      >
        <template #button>
        <van-button 
          size="small" 
          type="primary" 
          @click="getCode"
          :disabled="!canGetCode"
        >
        {{ countdown > 0 ? `${countdown}s后重试` : '获取验证码' }}
        </van-button>
      </template>
      </van-field>
    </div>

    <div class="button-group">
      <van-button @click="handleLogin" type="primary" block class="login-btn">登录</van-button>
    </div>

    <div v-if="passLogin" class="footer-tip" @click="changeSmsLogin">—— 短信登录 ——</div>
    <div v-if="smsLogin" class="footer-tip" @click="changePassLogin">—— 账号密码登录 ——</div>
  </div>
        
        
    

</template>

<script>
import { Button } from 'vant';
import { TreeSelect } from 'vant';
import { Dialog } from "vant";
import { List } from "vant";
import { Cascader } from "vant";
import { Popup } from "vant";
import { Search } from "vant";
import { Sticky } from "vant";
import { Icon } from "vant";
import { Field } from 'vant';
import { ContactList } from 'vant';
import { Cell, CellGroup } from 'vant';
import { Picker } from 'vant';

import { Row, Col } from 'vant';
import JSEncrypt from 'jsencrypt';
import { login,getSmsCode,checkSmsCode } from '@/api/login'


export default {

  data() {
    return {
      account: '',
      phone: '',
      password: '',
      passLogin: true,
      smsLogin: false,
      smsCode:'',
      countdown: 0,
      timer: null,
      showPassword:false
      
    }
  },

  components: {
    [Button.name]: Button,
    [TreeSelect.name]: TreeSelect,
    [Dialog.name]: Dialog,
    [List.name]: List,
    [Cascader.name]: Cascader,
    [Popup.name]: Popup,
    [Search.name]: Search,
    [Sticky.name]: Sticky,
    [Icon.name]: Icon,
    [Field.name]: Field,
    [ContactList.name]: ContactList,
    [CellGroup.name]: CellGroup,
    [Cell.name]: Cell,
    [Picker.name]: Picker,
    [Row.name]: Row,
    [Col.name]: Col
  },
  name: "HomeBox",
  computed: {
    canGetCode() {
      return /^1[3-9]\d{9}$/.test(this.phone) && this.countdown === 0
    }
  },
  methods: {
     handleLogin() {
       if(this.passLogin){
        const encryptor = new JSEncrypt();
        encryptor.setPublicKey("MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiuOTICS0S52daWYkp+K2nbmsBkO+92d4G97dqMpSDpVKN4ytt64I2cvuYuJXgDt/9A3hyZic4wHVysmqZZlPPD91X9H0mREeWfQ363GwZFBHa0g4V31QQWO7tsGPoeH1zQIyxop2Q5eCT8TMEb1QF/AVhZShd0JB4svWd9w0SYe7Hl49feyY9IQqfyA7WQlxbnS5RymD/5+natKJyIN7+GGb1V+bBIhPWNShcqgGpOV28DYyS9YHubyVCpBASnE/hu3ITiXs0eYitlg6z2CB+TQ0DK20neQNcKVR7Ed+gO63HjfkPC22JFJFCImFvKUkOd0OieeZlnuM2YUj5AUF2QIDAQAB");
        const pass = encryptor.encrypt(this.password);
        login({username:this.account, password:pass}).then((res)=>{
          if(res && res.code === 0){
            this.persistToken(res && res.data);
            this.$router.push("/home");
          }else{
            Dialog.alert({
                    message: "登录失败,请联系管理员！"
                  });
          }
        }).catch(() => {
                Dialog.alert({
                    message: "操作异常,请联系管理员！"
                  });
              });
       }else if(this.smsLogin){
          checkSmsCode({phone:this.phone,smsCode:this.smsCode}).then((res)=>{
            if(res && res.code === 0){
              this.persistToken(res && res.data);
              this.$router.push("/home");
            }else{
              Dialog.alert({
                      message: "验证失败,请联系管理员！"
                    });
            }
          }).catch(() => {
                  Dialog.alert({
                      message: "操作异常,请联系管理员！"
                    });
                });
       }
        
    },
    changeSmsLogin(){
      this.passLogin = false;
      this.smsLogin = true;
      this.account = "";
      this.password = "";
    },
    changePassLogin(){
      this.passLogin = true;
      this.smsLogin = false;
      this.phone = "";
      this.smsCode = ""; 
    },
     getCode() {
      if (!this.canGetCode) return
      // 调用获取验证码API
          getSmsCode({phone:this.phone}).then((res)=>{
            if(!res && res.code !== 0){
              Dialog.alert({
                      message: "登录失败,请联系管理员！"
                    });
            }
          }).catch(() => {
                  Dialog.alert({
                      message: "操作异常,请联系管理员！"
                    });
                });
          this.startCountdown()
    },
    startCountdown() {
      this.countdown = 60
      this.timer = setInterval(() => {
        if (this.countdown <= 0) {
          clearInterval(this.timer)
          return
        }
        this.countdown--
      }, 1000)
    },
    persistToken(token) {
      if (!token) return
      localStorage.setItem('authToken', token)
    },
    onSubmit(values) {
      console.log('提交登录', values)
    }
  },
  beforeUnmount() {
    clearInterval(this.timer)
  }
  
};
</script>

<style lang="less" scoped>

.loginContainer {
  height: 100vh;
  width: 100%;
  // background: linear-gradient(to bottom, #f5f7fa, #e4e8eb);
  display: flex;
  flex-direction: column;
  background-image: url("@/assets/beijing.png");
  // justify-content: center;
}

.login-header {
  margin-top: 30px;
  text-align: center;
  margin-bottom: 40px;
}

.welcome-text {
  font-size: 32px;
  font-weight: bold;
  color: #1989fa;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 16px;
  color: #666;
}

.logo-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.logo-image {
  width: 120px;
  height: auto;
}

.form-container {
  margin-bottom: 30px;
  padding: 10px;
}

.custom-field {
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.button-group {
  margin-bottom: 20px;
  padding: 10px;
}

.login-btn {
  margin-bottom: 15px;
  border-radius: 8px;
  height: 44px;
  
}

.register-btn {
  border-radius: 8px;
  height: 44px;
  border: 1px solid #1989fa;
  color: #1989fa;
}

.footer-tip {
  text-align: center;
  color: #999;
  font-size: 14px;
  margin-top: 20px;
}
::v-deep .van-field__label{
 max-width: 20%;
}


  


</style>