<template>
    <div class="dept_management">
        <el-row :gutter="20">
            <!--部门数据-->
            <el-col :span="5" :xs="24" style="border-right: 1px solid #eee;">
                <div class="head-container">
                    <el-input v-model="deptName" placeholder="请输入部门名称" clearable size="small" prefix-icon="el-icon-search"
                        style="margin-bottom: 20px" />
                </div>
                <div class="head-container">
                    <el-tree :default-expanded-keys="[102, 101]" :data="deptOptions" :props="defaultProps"
                        :expand-on-click-node="false" :filter-node-method="filterNode" ref="tree" node-key="id"
                        highlight-current @node-click="handleNodeClick">
                        <!-- 给节点添加图标 -->
                        <span slot-scope="{ node, data }" class="slot-t-node">
                            <template>
                                <span class="node_label">{{ node.label }}</span>

                                <span class="icon_list" v-if="!(['交控集团', '集团总部', '集团'].includes(node.label))">
                                    <i class="el-icon-circle-plus-outline" @click.stop="addHandle"></i>
                                    <i class="el-icon-edit-outline" @click.stop="editHandle" style="margin: 0 5px ;"></i>
                                    <i class="el-icon-delete" @click.stop="delHandle"></i>
                                </span>

                            </template>
                        </span>
                    </el-tree>
                </div>
            </el-col>

            <!--用户数据-->
            <el-col :span="19" :xs="24">
                <el-tabs v-model="activeName" @tab-click="handleClick">
                    <el-tab-pane label="部门信息" name="部门信息"></el-tab-pane>
                    <el-tab-pane label="管辖路段" name="管辖路段"></el-tab-pane>
                    <el-tab-pane label="车辆管理" name="车辆管理"></el-tab-pane>
                    <el-tab-pane label="人员管理" name="人员管理"></el-tab-pane>
                    <el-tab-pane label="账号管理" name="账号管理"></el-tab-pane>
                </el-tabs>

                <deptComp :deptId="deptId" v-if="activeName == '部门信息'"></deptComp>
                <roadComp :deptId="deptId" v-if="activeName == '管辖路段'"></roadComp>
                <vehicleComp :deptId="deptId" v-if="activeName == '车辆管理'"></vehicleComp>
                <personnelComp :deptId="deptId" v-if="activeName == '人员管理'"></personnelComp>
                <accountComp :deptId="deptId" v-if="activeName == '账号管理'"></accountComp>

            </el-col>
        </el-row>
    </div>
</template>

<script>
import { listUser, deptTreeSelect } from "@/api/system/user";
import deptComp from './components/deptComp'
import accountComp from './components/accountComp'
import personnelComp from './components/personnelComp'
import roadComp from './components/roadComp'
import vehicleComp from './components/vehicleComp'
export default {
    components: {
        deptComp, accountComp, personnelComp, roadComp, vehicleComp
    },
    watch: {
        // 根据名称筛选部门树
        deptName(val) {
            this.$refs.tree.filter(val);
        }
    },

    data() {
        return {
            // 左边树选中的id
            deptId: undefined,
            activeName: '部门信息',
            // 部门名称搜索
            deptName: '',
            // 部门树选项
            deptOptions: undefined,
            // el-tree 配置项
            defaultProps: {
                children: "children",
                label: "label"
            },
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                userName: undefined,
                nickName: undefined,
                phonenumber: undefined,
                status: undefined,
                deptId: undefined
            },

        };
    },

    mounted() {
        this.getDeptTree();

        // console.log(this.$store.state.user.userInfo);
        // this.deptId = this.$st
    },

    methods: {


        addHandle() {
            console.log('添加');
        },
        editHandle() {
            console.log('修改');
        },
        delHandle() {
            console.log('删除');
        },

        // 导航栏改变
        handleClick(tab, e) {
            this.activeName = tab.name
        },

        /** 查询部门下拉树结构 */
        getDeptTree() {
            deptTreeSelect().then(response => {
                this.deptOptions = response.data;
                // console.log(response.data);
            });


        },

        // 节点单击事件
        handleNodeClick(data) {
            this.deptId = data.id;
            // this.handleQuery();
        },

        /** 查询用户列表 */
        handleQuery() {
            this.loading = true;

            // this.dateRange = [this.startTime, this.endTime]
            // console.log(this.dateRange);

            listUser(this.addDateRange(this.queryParams)).then(response => {
                this.userList = response.rows;
                this.table.total = response.total;
                this.loading = false;
            }
            );
        },

        // 筛选节点
        filterNode(value, data) {
            if (!value) return true;
            return data.label.indexOf(value) !== -1;
        },

    },
};
</script>


<style lang="scss" scoped>
::v-deep .el-tree-node__content {
    // padding-left: 25px !important;
    box-sizing: border-box;
}

.dept_management {
    padding: 15px;


    .slot-t-node {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        font-size: 14px;

        &:hover {
            color: #1890ff;
            .icon_list {
                visibility: visible;
            }
        }

        .node_label {
            width: 65%;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .icon_list {
            width: 30%;
            display: flex;
            padding-right: 15px;
            box-sizing: border-box;
            visibility: hidden;

        }

    }


}
</style>