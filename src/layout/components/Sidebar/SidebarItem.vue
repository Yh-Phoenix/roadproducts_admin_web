<template>
  <div v-if="!item.hidden">
    <template
      v-if="hasOneShowingChild(item.children, item) && (!onlyOneChild.children || onlyOneChild.noShowingChildren) && !item.alwaysShow">
      <app-link v-if="onlyOneChild.meta" :to="resolvePath(onlyOneChild.path, onlyOneChild.query)">
        <el-menu-item :index="resolvePath(onlyOneChild.path)" :class="{ 'submenu-title-noDropdown': !isNest }">
          <item :icon="onlyOneChild.meta.icon || (item.meta && item.meta.icon)" :title="onlyOneChild.meta.title" />
        </el-menu-item>
      </app-link>
    </template>

    <el-submenu v-else ref="subMenu" :index="resolvePath(item.path)" popper-append-to-body>
      <template slot="title">
        <item v-if="item.meta" :icon="item.meta && item.meta.icon" :title="item.meta.title" />
      </template>
      <sidebar-item v-for="child in item.children" :key="child.path" :is-nest="true" :item="child"
        :base-path="resolvePath(child.path)" class="nest-menu" />

    </el-submenu>
  </div>
</template>

<script>
import path from 'path'
import { isExternal } from '@/utils/validate'
import Item from './Item'
import AppLink from './Link'
import FixiOSBug from './FixiOSBug'

export default {
  name: 'SidebarItem',
  components: { Item, AppLink },
  mixins: [FixiOSBug],
  props: {
    // route object
    item: {
      type: Object,
      required: true
    },
    isNest: {
      type: Boolean,
      default: false
    },
    basePath: {
      type: String,
      default: ''
    },
    colorIndex: {
      type: Number
    }
  },
  data() {
    this.onlyOneChild = null
    return {
      // iconColors: ['#ffaca5', '#54aeff', '#71c3ae', '#d8bc37', '#339af0', '#c798aa', '#9f8ee0', '#75c05f', '#fbb05e', '#69ceed', '#668ed2', '#9f8ee0', '#8fdc86', '#fea23f', '#fa766b', '#a3a3c0', '#71c3ae', '#c798aa', '#cdcc65', '#94bce5', '#ffaca5', '#54aeff', '#71c3ae', '#d8bc37', '#339af0', '#c798aa', '#9f8ee0', '#75c05f', '#fbb05e', '#69ceed', '#668ed2', '#9f8ee0', '#8fdc86', '#fea23f', '#fa766b', '#a3a3c0', '#71c3ae', '#c798aa', '#cdcc65', '#94bce5'],

    }
  },
  mounted() {

    // if (this.$refs.myIcon?.className == 'icon-box') {
    //   this.$refs.myIcon.style.backgroundColor = this.iconColors[this.colorIndex]
    // }


  },
  methods: {
    hasOneShowingChild(children = [], parent) {
      if (!children) {
        children = [];
      }
      const showingChildren = children.filter(item => {
        if (item.hidden) {
          return false
        } else {
          // Temp set(will be used if only has one showing child)
          this.onlyOneChild = item
          return true
        }
      })

      // When there is only one child router, the child router is displayed by default
      if (showingChildren.length === 1) {
        return true
      }

      // Show parent if there are no child router to display
      if (showingChildren.length === 0) {
        this.onlyOneChild = { ...parent, path: '', noShowingChildren: true }
        return true
      }

      return false
    },
    resolvePath(routePath, routeQuery) {
      if (isExternal(routePath)) {
        return routePath
      }
      if (isExternal(this.basePath)) {
        return this.basePath
      }
      if (routeQuery) {
        let query = JSON.parse(routeQuery);
        return { path: path.resolve(this.basePath, routePath), query: query }
      }
      return path.resolve(this.basePath, routePath)
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-submenu__title i {
  color: #fff;
}


// 下拉列表的下拉箭头
::v-deep .el-submenu {

  // 当列表收起
  .el-submenu__title {
    .el-icon-arrow-down {
      -webkit-transform: rotate(-90deg);
    }
  }
  // 当列表展开
  &.is-opened>.el-submenu__title>.el-icon-arrow-down {

    -webkit-transform: rotate(0deg);
  }
}

// 一级列表选中颜色
.el-menu-item.is-active {
  background-color: #2c98fd !important;
  color: #fff;

  span {
    color: #fff;
  }

}

// 二级列表选中的颜色
.nest-menu ::v-deep .router-link-exact-active .el-menu-item.is-active {
  background-color: rgba(255, 255, 255, .70) !important;

  span {
    color: #017aeb;
  }
}

.nest-menu ::v-deep .el-submenu .el-submenu__title {
  span {
    padding-left: 40px;
  }
}

.nest-menu ::v-deep a .el-menu-item {
  span {
    padding-left: 40px;
  }
}
</style>
