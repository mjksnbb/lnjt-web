<template>
  <nav-bar
    :title="title"
    :left-text="leftText"
    :right-text="rightText"
    :left-arrow="leftArrow"
    :border="border"
    :fixed="fixed"
    :placeholder="placeholder"
    @click-left="onClickLeft"
    @click-right="onClickRight"
  >
    <template #right>
      {{ rightText }}
      <slot name="right" />
    </template>
  </nav-bar>
</template>

<script>
import { NavBar } from "vant";
import "vant/lib/nav-bar/style";

export default {
  name: "NavigationBar",
  components: {
    NavBar
  },
  props: {
    // 标题
    title: {
      type: String,
      default: "标题"
    },
    // 左边标题
    leftText: {
      type: String,
      default: ""
    },
    // 右边标题
    rightText: {
      type: String,
      default: ""
    },
    // 右边插槽图片名称
    iconName: {
      type: String,
      default: ""
    },
    // 是否显示左侧箭头
    leftArrow: {
      type: Boolean,
      default: false
    },
    // 是否显示下边框
    border: {
      type: Boolean,
      default: true
    },
    // 是否固定在顶部
    fixed: {
      type: Boolean,
      default: true
    },
    // 是否占位
    placeholder: {
      type: Boolean,
      default: true
    }
  },
  methods: {
    onClickLeft: function() {
      this.$emit("on-click-left");
    },
    onClickRight: function() {
      this.$emit("on-click-right");
    }
  }
};
</script>
<style scoped lang="less">
::v-deep .van-nav-bar {
  z-index: 99;
}

::v-deep .van-nav-bar__right {
  color: rgb(25, 137, 250);
}
</style>