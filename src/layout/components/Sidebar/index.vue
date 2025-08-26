<template>
    <div :class="{ 'has-logo': showLogo }"
        :style="{ backgroundColor: settings.sideTheme === 'theme-dark' ? variables.menuBackground : variables.menuLightBackground }">
        <logo v-if="showLogo" :collapse="isCollapse" />
        <el-scrollbar :class="settings.sideTheme" wrap-class="scrollbar-wrapper">
            <el-menu :default-active="activeMenu" :collapse="isCollapse"
                :text-color="settings.sideTheme === 'theme-dark' ? variables.menuColor : variables.menuLightColor"
                :unique-opened="true" :active-text-color="settings.theme" :collapse-transition="false" mode="vertical">
                <sidebar-item v-for="(route, index) in sidebarRoutersList" :key="route.path + index" :item="route"
                    :base-path="route.path" :colorIndex="index" />
            </el-menu>
        </el-scrollbar>
    </div>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import Logo from "./Logo";
import SidebarItem from "./SidebarItem";
import variables from "@/assets/styles/variables.scss";

export default {
    components: { SidebarItem, Logo },
    computed: {
        ...mapState(["settings"]),
        ...mapGetters(["sidebarRouters", "sidebar"]),
        activeMenu() {
            const route = this.$route;
            const { meta, path } = route;
            // if set path, the sidebar will highlight the path you set
            if (meta.activeMenu) {
                return meta.activeMenu;
            }
            return path;
        },
        showLogo() {
            return this.$store.state.settings.sidebarLogo;
        },
        variables() {
            return variables;
        },
        isCollapse() {
            return !this.sidebar.opened;
        },

        sidebarRoutersList() {
            // 如果是admin账号就不需要做菜单判断
            if (this.$store.state.user.userInfo.admin) {
                return this.sidebarRouters
            }

            let user = this.$store.state.user
            let arr = this.sidebarRouters
            // 是否是值班人员账号
            let unDutyPersonnel = user.userInfo.dutyStatus == '1' ? true : false
            let hasMyView = (user.roles.includes('ztzh') || user.roles.includes('home')) ? true : false


            arr = this.sidebarRouters.map(t => {
                // 如果是值班人员账号 就隐藏调度任务查询列表
                // if (t.children && t.children[0] && t.children[0].name == "OrderQuery") {
                //     t.hidden = !unDutyPersonnel
                // }

                // 然后显示调度任务列表
                if (t.children && t.children[0] && t.children[0].name == "OrderManagement") {
                    t.hidden = !unDutyPersonnel
                }

                // 然后显示调度任务列表
                if (t.children && t.children[0] && t.children[0].name == "MyWorkbench") {
                    t.hidden = hasMyView
                }

                return t
            })

            // if (this.$store.state.user.userInfo.dutyStatus == '1') {

            //     arr = this.sidebarRouters.map(t => {
            //         // 如果是值班人员账号 就隐藏调度任务查询列表
            //         if (t.children && t.children[0] && t.children[0].name == "OrderQuery") {
            //             t.hidden = true
            //         }

            //         // 然后显示调度任务列表
            //         if (t.children && t.children[0] && t.children[0].name == "OrderManagement") {
            //             t.hidden = false
            //         }

            //         return t
            //     })
            // } else {
            //     arr = this.sidebarRouters.map(t => {
            //         // 如果不是是值班人员账号 就显示调度任务查询列表
            //         if (t.children && t.children[0] && t.children[0].name == "OrderQuery") {
            //             t.hidden = false
            //         }

            //         // 然后隐藏调度任务列表
            //         if (t.children && t.children[0] && t.children[0].name == "OrderManagement") {
            //             t.hidden = true
            //         }

            //         return t
            //     })
            // }



            return arr
        },

    }
};
</script>
