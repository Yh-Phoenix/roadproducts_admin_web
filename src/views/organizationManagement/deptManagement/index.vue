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
                    <el-tree style="height: 705px;overflow-y: scroll;"  :default-expanded-keys="[102, 101]" :data="deptOptionsTree" :props="defaultProps"
                        :expand-on-click-node="false" :filter-node-method="filterNode" ref="tree" node-key="id"
                        highlight-current @node-click="handleNodeClick">
                        <!-- 给节点添加图标 -->
                        <span slot-scope="{ node, data }" class="slot-t-node">
                            <template>
                                <span class="node_label">{{ node.label }}</span>

                                <span class="icon_list" v-if="!(['交控集团', '集团总部', '集团'].includes(node.label))">
                                    <i class="el-icon-circle-plus-outline" @click.stop="addHandle(node.data)"></i>
                                    <i class="el-icon-edit-outline" @click.stop="editHandle(node.data)"
                                        style="margin: 0 5px ;"></i>
                                    <i class="el-icon-delete" @click.stop="delHandle(node.data)"></i>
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

                <deptComp ref="dept_comp" :deptId="deptId" v-if="activeName == '部门信息'"></deptComp>
                <roadComp :deptId="deptId" v-if="activeName == '管辖路段'"></roadComp>
                <vehicleComp :deptId="deptId" v-if="activeName == '车辆管理'"></vehicleComp>
                <personnelComp :deptId="deptId" v-if="activeName == '人员管理'"></personnelComp>
                <accountComp :deptId="deptId" v-if="activeName == '账号管理'"></accountComp>

            </el-col>
        </el-row>


        <!-- 添加或修改部门对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-row>
                    <el-col :span="24" v-if="form.parentId !== 0">
                        <el-form-item label="上级部门" prop="parentId">
                            <treeselect v-model="form.parentId" :options="deptOptions" :normalizer="normalizer"
                                placeholder="选择上级部门" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="部门名称" prop="deptName">
                            <el-input v-model="form.deptName" placeholder="请输入部门名称" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="显示排序" prop="orderNum">
                            <el-input-number v-model="form.orderNum" controls-position="right" :min="0" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="负责人" prop="leader">
                            <el-input v-model="form.leader" placeholder="请输入负责人" maxlength="20" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="联系电话" prop="phone">
                            <el-input v-model="form.phone" placeholder="请输入联系电话" maxlength="11" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="邮箱" prop="email">
                            <el-input v-model="form.email" placeholder="请输入邮箱" maxlength="50" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="部门状态">
                            <el-radio-group v-model="form.status">
                                <el-radio v-for="dict in dict.type.sys_normal_disable" :key="dict.value"
                                    :label="dict.value">{{ dict.label
                                    }}</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="类型" prop="type">
                            <el-select v-model="form.type" placeholder="请选择">
                                <el-option v-for="item in dict.type.dept_type" :key="item.value" :label="item.label"
                                    :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="办公地点" prop="type">
                            <el-input v-model="form.location" placeholder="请输入地址" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="辖区对应执法机构" class="more_item">
                            <el-input v-model="form.lawEnforcementAgency" placeholder="请输入地址" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="辖区对应高速交警机构" class="more_item">
                            <el-input v-model="form.trafficControlAgency" placeholder="请输入地址" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-form-item label="收款二维码：" prop="payCode">
                        <upload :filesList="filesList" :objParams="{ atmLimit: 1 }" @returnRes="_returnRes"
                            @returnResDel="_returnResDel" />
                    </el-form-item>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
    listDept,
    getDept,
    delDept,
    addDept,
    updateDept,
    listDeptExcludeChild,
} from "@/api/system/dept";
import { getDictList, getDeptListByOurSelf, getSystemDeptList } from "@/api/common.js";
import { listUser, deptTreeSelect } from "@/api/system/user";
import deptComp from './components/deptComp'
import accountComp from './components/accountComp'
import personnelComp from './components/personnelComp'
import roadComp from './components/roadComp'
import vehicleComp from './components/vehicleComp'
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import upload from "@/components/upload/upload";
export default {
    dicts: ["sys_normal_disable", "dept_type"],
    components: {
        deptComp, accountComp, personnelComp, roadComp, vehicleComp, Treeselect, upload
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
            deptOptionsTree: undefined,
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

            // 表单参数
            form: {},
            filesList: [],
            // 弹出层标题
            title: "",
            // 是否显示弹出层
            open: false,
            // 部门树选项
            deptOptions: [],
            // 表单校验
            rules: {
                parentId: [
                    { required: true, message: "上级部门不能为空", trigger: "blur" },
                ],
                deptName: [
                    { required: true, message: "部门名称不能为空", trigger: "blur" },
                ],
                orderNum: [
                    { required: true, message: "显示排序不能为空", trigger: "blur" },
                ],
                type: [{ required: true, message: "类型不能为空", trigger: "blur" }],
                email: [
                    {
                        type: "email",
                        message: "请输入正确的邮箱地址",
                        trigger: ["blur", "change"],
                    },
                ],
                phone: [
                    // {
                    //   pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
                    //   message: "请输入正确的手机号码",
                    //   trigger: "blur",
                    // },
                ],
            },
        };
    },

    mounted() {
        this.getDeptTree();

        // console.log(this.$store.state.user.userInfo);
        // this.deptId = this.$st
    },

    methods: {

        // 取消按钮
        cancel() {
            this.open = false;
            this.reset();
        },

        /** 提交按钮 */
        submitForm: function () {
            this.$refs["form"].validate((valid) => {
                if (valid) {
                    if (this.form.deptId != undefined) {
                        updateDept(this.form).then((response) => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.$refs.dept_comp.handleQuery();
                        });
                    } else {
                        addDept(this.form).then((response) => {
                            this.$modal.msgSuccess("新增成功");
                            this.open = false;
                            this.$refs.dept_comp.handleQuery();
                        });
                    }
                }
            });
        },

        _returnRes(row) {
            // console.log(row);
            this.form.payCode = row.fileUrl;
        },
        _returnResDel(items) {
            this.form.payCode = "";
            this.filesList = [];
        },

        /** 转换部门数据结构 */
        normalizer(node) {
            if (node.children && !node.children.length) {
                delete node.children;
            }
            return {
                id: node.deptId,
                label: node.deptName,
                children: node.children,
            };
        },

        // 弹出层表单重置
        reset() {
            this.filesList = [];
            this.imgsList = [];

            this.form = {
                deptId: undefined,
                parentId: undefined,
                deptName: undefined,
                orderNum: undefined,
                leader: undefined,
                phone: undefined,
                email: undefined,
                payCode: undefined,
                status: "0",
                location: undefined,
            };


            for (const key in this.form) {
                if (key == 'status') {
                    break
                }
                this.form[key] = undefined
            }
        },

        addHandle(row) {
            this.reset();
            if (row != undefined) {
                this.form.parentId = row.id;
            }
            this.open = true;
            this.title = "添加部门";
            listDept().then((response) => {
                this.deptOptions = this.handleTree(response.data, "deptId");
            });
        },
        editHandle(row) {
            this.reset();
            getDept(row.id).then((response) => {
                this.form = response.data;
                this.form.type = this.form.type + "";
                if (response.data.payCode) {
                    this.filesList = [
                        {
                            name: response.data.payCode,
                            url: process.env.VUE_APP_BASE_API + response.data.payCode,
                            response: {
                                data: {
                                    name: response.data.payCode,
                                    fileUrl: response.data.payCode,
                                    url: process.env.VUE_APP_BASE_API + response.data.payCode,
                                },
                            },
                        },
                    ];
                }
                setTimeout(() => {
                    this.open = true;
                });
                this.title = "修改部门";
                // { deptIdAndBelow: row.parentId, isFilter: false }
                getDeptListByOurSelf().then((response) => {
                    console.log(response);
                    response.data.deptId = response.data.deptId ? String(response.data.deptId) : ''
                    this.deptOptions = this.handleTree(response.data, "deptId");
                    if (this.deptOptions.length == 0) {
                        const noResultsOptions = {
                            deptId: this.form.parentId,
                            deptName: this.form.parentName,
                            children: [],
                        };
                        this.deptOptions.push(noResultsOptions);
                    }
                });
            });
        },
        delHandle(row) {
            this.$modal
                .confirm('是否确认删除名称为"' + row.label + '"的数据项？')
                .then(function () {
                    return delDept(row.id);
                })
                .then(() => {
                    this.$refs.dept_comp.handleQuery();
                    this.getDeptTree()
                    this.$modal.msgSuccess("删除成功");
                })
                .catch(() => { });
        },

        // 导航栏改变
        handleClick(tab, e) {
            this.activeName = tab.name
        },

        /** 查询部门下拉树结构 */
        getDeptTree() {
            deptTreeSelect().then(response => {
                this.deptOptionsTree = response.data;
                // console.log(response.data);
                this.filterDeptTree(this.deptOptionsTree[0])
            });


        },
        // 循环部门树过滤数通公司
        filterDeptTree(data) {
            if(data.children){
                // data.children = data.children.filter(t => t.id != 10287)
                data.children.forEach(t => {
                    this.filterDeptTree(t)
                })
            }      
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

<style>
.app-container {
    background-color: #fff;
}
</style>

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