<template>
    <div class="account_comp">

        <el-row>
            <el-form ref="ruleForm" label-width="90px" :inline="true" :model="formInline">

                <el-col :span="6">
                    <el-form-item label="姓名" prop="nickName">
                        <el-input v-model="formInline.nickName" placeholder="请输入" style="width: 100%" />
                    </el-form-item>
                </el-col>
                <el-col :span="6">
                    <el-form-item label="电话号码" prop="phonenumber">
                        <el-input v-model="formInline.phonenumber" placeholder="请输入" style="width: 100%" />
                    </el-form-item>

                </el-col>

                <el-col :span="6">

                    <el-form-item label="状态" prop="status">
                        <el-select v-model="formInline.status" clearable placeholder="请选择">
                            <el-option v-for="item in dict.type.sys_normal_disable" :key="item.value" :label="item.label"
                                :value="item.value"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="6">
                    <el-form-item label="值班状态：" prop="dutyStatus">
                        <el-select v-model="formInline.dutyStatus" clearable placeholder="请选择">
                            <el-option v-for="item in optionsJobStatus" :key="item.value" :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col>



            </el-form>
        </el-row>

        <div style="display: flex; justify-content: flex-end;padding-right: 15px;">
            <el-button type="primary" @click="handleQuery(undefined)">查询</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
        </div>

        <el-button type="primary" style="margin-bottom: 15px;" @click="handleAdd">新增</el-button>
        <el-button type="primary" style="margin-bottom: 15px;" @click="handleExport">导出</el-button>

        <vxe-grid :pager-config="table.page" border resizable auto-resize height="700" @page-change="handlePageChange"
            :loading="table.loading" :columns="columns" :data="table.datas">

            <template #status="{ row }">
                <el-switch v-model="row.status" active-value="0" inactive-value="1"
                    @change="handleStatusChange(row)"></el-switch>
            </template>

            <template #dutyStatus="{ row }">

                <span :style="{ color: row.dutyStatus == '1' ? '#41b883' : '#c80000' }">
                    {{ row.dutyStatus == '1' ? '值班中' : '休息中' }}
                </span>
            </template>


            <template #operation="{ row }">
                <el-button type="text" @click="handleUpdate(row)">修改</el-button>
                <el-button type="text" @click="handleDel(row)">删除</el-button>
            </template>

        </vxe-grid>


        <!-- 添加或修改用户配置对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="1200px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="100px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="用户姓名" prop="nickName">
                            <el-input v-model="form.nickName" placeholder="请输入用户姓名" maxlength="30" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="是否为用户" prop="status">
                            <el-select v-model="form.status" placeholder="请选择" class="width100">
                                <el-option label="是" value="0" />
                                <el-option label="否" value="1" />
                            </el-select>
                        </el-form-item>
                    </el-col>


                </el-row>

                <el-row style="padding-bottom: 5px;">
                    <el-col :span="12">
                        <el-form-item v-if="form.userId == undefined" label="用户账号" prop="userName">
                            <el-input v-model="form.userName" placeholder="请输入用户账号" maxlength="30" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item v-if="form.userId == undefined" label="用户密码" prop="password">
                            <el-input v-model="form.password" placeholder="请输入用户密码" type="password" maxlength="20"
                                show-password />
                        </el-form-item>
                    </el-col>
                </el-row>


                <el-row>

                    <el-col :span="12">
                        <el-form-item label="归属部门" prop="deptId">
                            <treeselect  v-model="form.deptId" :options="deptOptions" :show-count="true"
                                placeholder="请选择归属部门" />
                        </el-form-item>
                    </el-col>


                    <el-col :span="12">
                        <el-form-item label="其他所属部门：" prop="secondDeptId">

                            <treeselect :flat="true"  :multiple="true" v-model="form.secondDeptId" :options="deptOptions2"
                                :show-count="true" placeholder="请选择其他所属部门" />

                        </el-form-item>
                    </el-col>

                </el-row>



                <el-row>

                    <el-col :span="12">
                        <el-form-item label="手机号码" prop="phonenumber">
                            <el-input v-model="form.phonenumber" placeholder="请输入手机号码" maxlength="11" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="角色">
                            <el-select v-model="form.roleIds" multiple placeholder="请选择角色">
                                <el-option v-for="item in roleOptions" :key="item.roleId" :label="item.roleName"
                                    :value="item.roleId" :disabled="item.status == 1"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                </el-row>


                <el-row>
                    <el-form-item label="照片" prop="avatar">
                        <upload :imgsList="imgsList" v-model="form.avatar" :filesList="filesList"
                            :objParams="{ atmLimit: 1 }" @returnRes="_returnRes" @returnResDel="_returnResDel" />
                    </el-form-item>
                </el-row>


                <el-row>
                    <el-col :span="24">
                        <el-form-item label="备注">
                            <el-input v-model="form.remark" type="textarea" placeholder="请输入内容"></el-input>
                        </el-form-item>
                    </el-col>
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
import { listUser, getUser, updateUser, addUser, delUser, changeUserStatus, deptTreeSelect } from "@/api/system/user";
import { noFilterDepartmentList } from "@/api/common.js";
import { getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
import upload from "@/components/upload/upload";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";


export default {
    dicts: ['sys_normal_disable'],
    components: { upload, Treeselect },
    props: ['deptId'],
    watch: {
        // 监听传过来的id 如果改变就重新获取数据 重新渲染表格
        deptId: {
            handler(n, o) {
                // console.log(n);
                this.handleQuery(n)
                this.crow.deptId = n
            },
            immediate: true
        }
    },
    data() {
        return {
            table: {
                loading: true,
                page: {
                    currentPage: 1,
                    pageSize: 10,
                    pageSizes: [10, 20, 50],
                    total: 0,
                },
                datas: []
            },
            columns: [
                {
                    title: "用户编号",
                    field: "userId",
                    align: "center",
                    width: 80
                },
                {
                    title: "用户姓名",
                    field: "nickName",
                    align: "center",
                },
                {
                    title: "用户账号",
                    field: "userName",
                    align: "center",
                },

                {
                    title: "公司名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "部门名称",
                    field: "deptName",
                    align: "center",
                },
                {
                    title: "电话号码",
                    field: "phonenumber",
                    align: "center",
                },
                {
                    title: "状态",
                    slots: { default: "status" },
                    align: "center",
                    width: 60
                },
                {
                    title: "值班状态",
                    slots: { default: "dutyStatus" },
                    align: "center",
                    width: 80

                },
                {
                    title: "创建时间",
                    field: "createTime",
                    align: "center",
                },
                {
                    title: "操作",
                    // field: "companyName",
                    slots: { default: 'operation' },
                    align: "center",
                },
            ],
            // 添加弹窗
            isShowAdd: false,
            // 传给详情页的数据(只用到了公司名称)
            crow: {},

            formInline: {
                nickName: undefined,
                phonenumber: undefined,
                status: undefined,
                dutyStatus: undefined,
            },

            // 值班状态
            optionsJobStatus: [
                { label: "值班中", value: "1" },
                { label: "未值班", value: "0" },
            ],

            // 是否显示弹出层（新增或修改）
            open: false,
            // 弹出层表单参数
            form: {},
            // 弹出层标题
            title: "",
            // 部门树选项
            deptOptions: undefined,
            // 其他所属部门树
            deptOptions2: undefined,
            // 角色选项
            roleOptions: [],

            // 上传图片列表
            imgsList: [],
            filesList: [],
            // 默认密码
            initPassword: undefined,
            // 表单校验
            rules: {
                userName: [
                    { required: true, message: "用户账号不能为空", trigger: "blur" },
                    { min: 2, max: 20, message: '用户账号长度必须介于 2 和 20 之间', trigger: 'blur' }
                ],
                nickName: [
                    { required: true, message: "用户昵称不能为空", trigger: "blur" }
                ],
                deptId: [
                    { required: true, message: "请选择归属部门", trigger: "change" }
                ],
                password: [
                    { required: true, message: "用户密码不能为空", trigger: "blur" },

                    { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/, min: 5, max: 20, message: '密码包括字母大小写（区分大小写）、数字、符号，最少8位数！', trigger: 'blur' }
                ],
                email: [
                    {
                        type: "email",
                        message: "请输入正确的邮箱地址",
                        trigger: ["blur", "change"]
                    }
                ],
                phonenumber: [
                    {
                        pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
                        message: "请输入正确的手机号码",
                        trigger: "blur"
                    }
                ],
                idCard: [
                    { pattern: /^\d{6}((((((19|20)\d{2})(0[13-9]|1[012])(0[1-9]|[12]\d|30))|(((19|20)\d{2})(0[13578]|1[02])31)|((19|20)\d{2})02(0[1-9]|1\d|2[0-8])|((((19|20)([13579][26]|[2468][048]|0[48]))|(2000))0229))\d{3})|((((\d{2})(0[13-9]|1[012])(0[1-9]|[12]\d|30))|((\d{2})(0[13578]|1[02])31)|((\d{2})02(0[1-9]|1\d|2[0-8]))|(([13579][26]|[2468][048]|0[048])0229))\d{2}))(\d|X|x)$/, message: "请输入正确的身份证号码", trigger: "blur" }
                ]
            }
        };
    },

    mounted() {

        this.getDeptTree()
    },

    methods: {

        /** 导出按钮操作 */
        handleExport() {
            let queryParams = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                deptId: this.deptId,
            }
            this.download('system/user/export', {
                ...queryParams
            }, `账号管理_${new Date().getTime()}.xlsx`)
        },

        // 取消按钮
        cancel() {
            this.open = false;
            this.reset();
        },

        _returnRes(row) {
            const obj = {
                name: row.fileName,
                attachId: row.id,
                fileUrl: row.fileUrl,
            };
            this.imgsList.push(obj);
            // console.log(this.imgsList);
        },
        _returnResDel(items) {
            this.imgsList = [];
        },

        /** 提交按钮 */
        submitForm: function () {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.imgsList.length != 0) this.form.avatar = this.imgsList[0].fileUrl;

                    // 如果没有上传头像就用默认的
                    if (!this.form.avatar) {
                        this.form.avatar = '/profile/20240201/8d12fe9a631f46f79d6027c2706a60f8.png'
                    }
                    this.form.secondDeptId = this.form.secondDeptId && this.form.secondDeptId.length > 0 ? this.form.secondDeptId.map(t => t).join(',') : ''

                    getPublicKey().then(res => {
                        const encryptor = new JSEncrypt();
                        encryptor.setPublicKey(res.data); // 设置公钥
                        this.form.password = encryptor.encrypt(this.form.password);//加密

                        if (this.form.userId != undefined) {
                            updateUser(this.form).then(response => {
                                this.$modal.msgSuccess("修改成功");
                                this.open = false;
                                this.handleQuery();
                            });
                        } else {
                            addUser(this.form).then(response => {
                                this.$modal.msgSuccess("新增成功");
                                this.open = false;
                                this.handleQuery();
                            });
                        }
                    })

                }
            });
        },


        /** 查询部门下拉树结构 */
        getDeptTree() {
            deptTreeSelect().then(response => {
                this.deptOptions = response.data;
                // console.log(response.data);
            });

            // 其他所属部门
            noFilterDepartmentList(this.$store.getters.userInfo.companyId).then(res => {
                this.deptOptions2 = res.data;

            })
        },

        // 表单重置
        resetForm(formName) {
            this.$nextTick(() => {
                this.$refs[formName].resetFields();

            })
        },

        // 弹出层表单重置
        reset() {
            this.filesList = [];
            this.imgsList = [];

            this.form = {
                userId: undefined,
                deptId: undefined,
                userName: undefined,
                nickName: undefined,
                password: undefined,
                phonenumber: undefined,
                email: undefined,
                sex: undefined,
                status: "0",
                remark: undefined,
                postIds: [],
                roleIds: [],
                idCard: undefined,
                joinUsTime: undefined,
                startWorkTime: undefined,
                politicalStatus: undefined,
                nativePlace: undefined,
                jobStatus: undefined,
                avatar: undefined
            };


            for (const key in this.form) {
                this.form[key] = undefined
            }
        },

        // 用户状态修改
        handleStatusChange(row) {
            let text = row.status === "0" ? "启用" : "停用";
            this.$modal.confirm('确认要"' + text + '""' + row.userName + '"用户吗？').then(function () {
                return changeUserStatus(row.userId, row.status);
            }).then(() => {
                this.$modal.msgSuccess(text + "成功");
            }).catch(function () {
                row.status = row.status === "0" ? "1" : "0";
            });
        },

        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = "添加用户";

            console.log(this.form);
            getUser().then(response => {
                this.roleOptions = response.roles;
                this.form.password = this.initPassword;
            });
        },

        // 列表删除按钮
        handleDel(row) {
            const userIds = row.userId;
            this.$modal.confirm('是否确认删除用户编号为"' + userIds + '"的数据项？').then(function () {
                return delUser(userIds);
            }).then(() => {
                this.handleQuery();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },

        /** 修改按钮操作 */
        handleUpdate(row) {
            const userId = row.userId;
            getUser(userId).then(response => {
                // console.log(response.data);
                this.open = true;
                this.reset();
                this.form = response.data;


                this.imgsList.push({
                    fileUrl: this.form.avatar
                })


                // 如果为空字符串的话 其他所属部门树就会显示unknown  所以需要转成undefined
                // if (!this.form.secondDeptId || this.form.secondDeptId.length == 0) {
                //   this.form.secondDeptId = undefined
                // }
                this.form.secondDeptId = this.form.secondDeptId ? this.form.secondDeptId.split(',').map(t => Number(t)) : undefined

                // this.postOptions = response.posts;
                this.roleOptions = response.roles;
                this.$set(this.form, "postIds", response.postIds);
                this.$set(this.form, "roleIds", response.roleIds);

                this.title = "修改用户";
                this.form.password = "";
            });
        },




        // 页码改变
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.handleQuery();
        },

        /** 获取列表数据 */
        handleQuery(n) {
            this.table.loading = true;
            let queryParams = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                deptId: n || this.deptId,
            }
            // console.log(queryParams);
            listUser(queryParams).then(response => {
                response.rows.map(t => {
                    // 将部门信息里的东西搬出来 方便表格字段绑定
                    t.deptName = t.dept.deptName
                    t.remark = t.remark || t.dept.remark
                })
                this.table.datas = response.rows;
                this.table.page.total = response.total;
                this.table.loading = false;
            }
            );
        },
    },
};
</script>