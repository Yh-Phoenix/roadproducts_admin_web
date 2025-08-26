<template>
  <div class="item-card">
    <div class="card" v-for="(t, i) in list" :key="i">
      <div class="left-icon">
      <div class="icon-img" v-if="i==0">
        <img src="@/assets/opera1.png" alt="" >
      </div>
      <div class="icon-img icon-img1" v-if="i==1">
        <img src="@/assets/opera2.png" alt="" >
      </div>
      <div class="icon-img icon-img2" v-if="i==2">
        <img src="@/assets/opera3.png" alt="" >
      </div>
      <div class="icon-img icon-img3" v-if="i==3">
        <img src="@/assets/opera4.png" alt="" >
      </div>
      </div>

      <div class="right-item">
        <span :style="{color:i==0?'#498CFF':i==1?'#F7902F':i==2?'#21B762':'#FE5D5B'}">{{ t.val || 0 }}</span>
        <span>{{ t.label }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    // [{label:'',val:''}]
    list: {
      type: Array,
    },
  },
  data() {
    return {};
  },
};
</script>


<style lang="scss" scoped>
.item-card {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  //   background-color: #fff;
  padding: 15px 0;

  .card {
    width: 24%;
    background-color: #fff;
    box-sizing: border-box;
    padding: 30px;
    border: 1px solid #ccc;
    display: flex;
    align-items: center;

    .left-icon {
      margin-right: 25px;
      .icon-img{
        width: 80px;
        height: 80px;
        border-radius: 4px;
        background: #E3F2FF;
        box-shadow: 0px 4px 6px 0px rgba(74,141,255,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .icon-img1{
        background: #FFF3EF;
box-shadow: 0px 4px 6px 0px rgba(208,105,8,0.3);
      }
      .icon-img2{
        background: #E2F8E8;
box-shadow: 0px 4px 6px 0px rgba(36,184,96,0.3);
      }
      .icon-img3{
        background: #FEEFEE;
box-shadow: 0px 4px 6px 0px rgba(254,87,85,0.3);
      }
    }

    .right-item {
      display: flex;
      flex-direction: column;
      span {
        line-height: 28px;

        &:nth-child(1) {
          font-size: 48px;
          font-weight: bold;
          margin-bottom: 10px;
        }
      }
    }
  }
}
</style>