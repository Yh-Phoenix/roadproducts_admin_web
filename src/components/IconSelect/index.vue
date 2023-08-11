<!-- @author zhengjie -->
<template>
  <div class="icon-body">
    <!-- <el-input v-model="name" class="icon-search" clearable placeholder="请输入图标名称" @clear="filterIcons"
      @input="filterIcons">
      <i slot="suffix" class="el-icon-search el-input__icon" />
    </el-input> -->
    <div class="icon-list">
      <div class="list-container">
        <div v-for="(item, index) in iconList" class="icon-item-wrapper" :key="index"
          @click="selectedIcon(item.font_class)">
          <div :style="{ backgroundColor: iconColors[index] }" :class="['icon-item', { active: activeIcon === item }]">
            <i :class="'icon-' + item.font_class" class="icon iconfont"
              style="height: 20px;width: 20px; display: inline-block;"></i>
            <!-- <svg-icon :icon-class="item" class-name="icon" style="height: 25px;width: 16px;"/>
            <span>{{ item }}</span> -->
          </div>
        </div>

        <!-- <i @click="selectedIcon('icon-null')" :class="'icon-null'" class="icon iconfont"
          style="height: 20px;width: 20px; display: inline-block;">空</i> -->
      </div>
    </div>
  </div>
</template>

<script>
// 新图标库数据
import { glyphs } from '../../assets/font_4180268_h626eyyou36/iconfont.json'
export default {
  name: 'IconSelect',
  props: {
    activeIcon: {
      type: String
    }
  },
  data() {
    return {
      name: '',
      iconList: glyphs,
      iconColors: ['#ffaca5', '#54aeff', '#71c3ae', '#d8bc37', '#339af0', '#c798aa', '#9f8ee0', '#75c05f', '#fbb05e', '#69ceed', '#668ed2', '#9f8ee0', '#8fdc86', '#fea23f', '#fa766b', '#a3a3c0', '#71c3ae', '#c798aa', '#cdcc65', '#94bce5', '#ffaca5', '#54aeff', '#71c3ae', '#d8bc37', '#339af0', '#c798aa', '#9f8ee0', '#75c05f', '#fbb05e', '#69ceed', '#668ed2', '#9f8ee0', '#8fdc86', '#fea23f', '#fa766b', '#a3a3c0', '#71c3ae', '#c798aa', '#cdcc65', '#94bce5']
    }
  },
  methods: {
    filterIcons() {
      this.iconList = glyphs
      if (this.name) {
        this.iconList = this.iconList.filter(item => item.name.includes(this.name))
      }
    },
    selectedIcon(name) {
      this.$emit('selected', name)
      document.body.click()
    },
    reset() {
      this.name = ''
      this.iconList = glyphs
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.icon-body {
  width: 100%;
  padding: 10px;

  .icon-search {
    position: relative;
    margin-bottom: 5px;
  }

  .icon-list {
    height: 200px;
    overflow: auto;

    .list-container {
      display: flex;
      flex-wrap: wrap;

      .icon-item-wrapper {
        width: calc(100% / 3);
        height: 25px;
        line-height: 25px;
        cursor: pointer;
        display: flex;
        margin: 5px 0;

        .icon-item {
          width: 33px;
          height: 33px;
          border-radius: 50%;
          position: relative;

          i {
            width: 11px;
            height: 11px;
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-40%, -65%);
          }

          // &:hover {
          //   background: #ececec;
          //   border-radius: 50%;

          // }

          // span {
          //   display: inline-block;
          //   vertical-align: -0.15em;
          //   fill: currentColor;
          //   padding-left: 2px;
          //   overflow: hidden;
          //   text-overflow: ellipsis;
          //   white-space: nowrap;
          // }
        }

        .icon-item.active {
          background: #ececec;
          border-radius: 5px;
        }
      }
    }
  }
}
</style>
