<!-- 无人机创建 -->
<template>
    <div class="app-container">
        <el-form :model="ruleForm" label-width="100px" :rules="rules" ref="queryForm" :inline="true">

            <div class="basic-information">
                <div class="title">
                    基本信息
                </div>
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="所属公司" prop="companyId">
                            <el-select v-model="ruleForm.companyId" clearable placeholder="请选择" @change='companyChange'>
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="6" v-if="pfStatus == 2 || pfStatus == 1">
                        <el-form-item label-width="100px" label="部门名称" prop="orgId">
                            <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="cascader"
                                :key="cascaderKey" :options="DWList" @change="handleChange"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col>
                </el-row>
            </div>



            <div class="patrol-information">
                <div class="title">
                    无人机任务信息
                </div>

                <el-row>

                    <el-col :span="6">
                        <!-- 清障路段 -->
                        <el-form-item label-width="100px" label="路线" prop="roadId" v-if="pfStatus == 2 || pfStatus == 1">
                            <el-select clearable v-model="ruleForm.roadId" @change="changeRoad" placeholder="请选择">
                                <el-option v-for="(item, i) in lxList" :key="item.id + '-' + i" :label="item.roadDesc"
                                    :value="item.id"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
        <el-col :span="6" v-if="pfStatus == 2 || pfStatus == 1">
            <el-form-item label="桩号位置" :prop="'stakeK'" :rules="{
              required: true,
              message: '不能为空',
              trigger: 'change',
            }">

              <div style="display: flex">
                <el-input placeholder="公里" v-model="ruleForm.stakeK" style="width: 150px">
                  <template slot="prepend">{{ ruleForm.locationType == 2 ? ruleForm.patrolDirection : '' }}K</template>

                </el-input>
                <el-input placeholder="米" v-model="ruleForm.stakeM" style="width: 150px">
                  <template slot="prepend">+</template>
                </el-input>
              </div>

            </el-form-item>
          </el-col>
            <el-col :span="6" >
                        <el-form-item label-width="100px" label="任务时间" prop="taskTime">
                            <el-date-picker
                                v-model="ruleForm.taskTime"
                                type="datetime" 
                                value-format="yyyy-MM-dd HH:mm:ss"
                                placeholder="选择日期时间">
                                </el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6" v-if="pfStatus == 2">
                        <el-form-item label-width="100px" label="操作人员" prop="operUserId">
                            <el-select v-model="ruleForm.operUserId"  placeholder="请选择">
                                <el-option v-for="item in xcbzList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="6" v-if="pfStatus == 2">
                        <el-form-item label-width="100px" label="无人机号" prop="droneId">
                            <el-select v-model="ruleForm.droneId" placeholder="请选择" @change="changeDrone">
                                <el-option v-for="item in cllist" :key="item.id" :label="item.deviceName"
                                    :value="item.id"></el-option>
                            </el-select>

                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label-width="100px" label="任务描述" style="width: 100%;">
                            <el-input style="width: 640px;" type="textarea" :rows="3" placeholder="请输入任务描述" clearable
                                v-model="ruleForm.taskDesc">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>


            </div>
        </el-form>

        <div class="btn-group">
            <el-button @click="resetForm('queryForm')">取消</el-button>
            <el-button type="primary" @click="submitForm('queryForm')">提交</el-button>
        </div>

    </div>
</template>
<script>
import {
    getRoadList,
} from "@/api/organizationManagement.js";
import {
    getUserList,
    getMainRoadInfoList,
    getDepartmentTree,
    getDeptListByUser
} from "@/api/common.js";
import { droneMachineList } from '@/api/propertyInfo.js'
import {addDroneWork,updateDrone,getDroneDetail} from '@/api/drone/index.js'
export default {
    data() {
        return {
            pfStatus: 0,//派发状态，0为集团派发，1为公司派发，2为部门派发
            // 用来做防抖
            debounce: false,
            // 是否是修改页面
            isModify: false,
            edit: false,
            lxList: [],
            cllist: [],
            depList: [],
            // // 部门列表
            DWList: [],
            cascaderKey: 0,
            xcbzList: [],
            deptList: [],
            ldList: [],
            ruleForm: {
                companyId: null,
                orgId: null,
                taskDesc: null,
                droneId: null,
                routeId: null,
                roadId: null,
                operUserId: null,
                stakeK: null,
                stakeM: null,
                pfStatus: null,
                droneName:null,
                roadName:null,
                stakeK:null,
                stakeM:null
            },
            rules: {
                companyId: [{ required: true, message: "请选择", trigger: "change" }],
                orgId: [{ required: true, message: "请选择", trigger: "change" }],
                taskTime:[{ required: true, message: "请选择", trigger: "change" }],
                roadId: [{ required: true, message: "请选择", trigger: "change" }],
                operUserId: [{ required: true, message: "请选择", trigger: "change" }],
                droneId: [{ required: true, message: "请选择", trigger: "change" }],
                stakeK:[{ required: true, message: "请输入", trigger: "blur" }],
            },
        };
    },
    created() {
        if (this.$route.query?.id) {
            this.edit = true;
            this.getEditData(this.$route.query?.id);
            return
        }
        this.getMainRoadInfoData();
        // this.gettVehicleInfoList();
        this.getxcbzData();
        // 获取公司和部门
        this.getDptData();

    },
    mounted() {
        // 根据部门类型判断派发状态是什么派发
        const deptType = this.$store.getters.userInfo.dept.type
        if (deptType == 0 || deptType == 3) {
            this.pfStatus = 0
        } else if (deptType == 1 || deptType == 100 || deptType == 104 || deptType == 108 || deptType == 109) {
            this.pfStatus = 1
        } else {
            this.pfStatus = 2
        }
    },
    methods: {
        changeDrone(value){
            const res  = this.cllist.find((e) => e.id == value)
            this.ruleForm.droneName = res.deviceName
            this.ruleForm.orgId = res.orgId
        },
        // 路段选择
        changeRoad(value) {
            const res  = this.lxList.find((e) => e.id == value)
            this.ruleForm.routeId = res.routeId
            this.ruleForm.roadName = res.roadDesc
        },
        //部门 级联选择器
        handleChange(id) {
            if (this.$refs.cascader) {
                this.ruleForm.orgDesc = this.$refs.cascader.getCheckedNodes()[0]?.label
                this.$refs.cascader.dropDownVisible = false

                this.ruleForm.signerId = ''
                this.ruleForm.roadType = ''
                this.ruleForm.patrolUserId = ''
                this.ruleForm.patrolNubId = ''

                // 巡查路线
                this.getMainRoadInfoData(id)
                // 巡查车号
                this.gettVehicleInfoList(id)
                // 巡查人员列表
                this.getxcbzData(id)
            }
        },
        // 巡查路线
        async getMainRoadInfoData(id) {
            const user = this.$store.getters.userInfo;
            const res = await getMainRoadInfoList({ orgId: id || user.dept.deptId })
            this.lxList = res.rows;
        },
        // 巡查车号
        async gettVehicleInfoList(Id) {
            const user = this.$store.getters.userInfo;
            const res = await droneMachineList({ orgId: Id })
            this.cllist = res.rows;
        },
        async getRoadListData() {
            const user = this.$store.getters.userInfo;
            const res = await getRoadList({ orgId: user.deptId });
            this.ldList = res.data;
        },
        // 获取数据回显
        async getEditData(id) {
            this.isModify = true
            const res = await getDroneDetail(id);
            if(res.data.pfStatus ==0 ){
                const res1 = await getMainRoadInfoList({ companyId: res.companyId })
                this.lxList = res1.rows;
                const res2 = await droneMachineList({ companyId: res.companyId  })
                this.cllist = res2.rows;
            }else{
                // 巡查路线
                this.getMainRoadInfoData(res.data.orgId)
                // 巡查车号
                this.gettVehicleInfoList(res.data.orgId)
                // 巡查人员列表
                this.getxcbzData(res.data.orgId)
            }
            // 获取公司和部门
            this.getDptData(res.data.companyId);
            setTimeout(() => {
                this.ruleForm = { ...res.data };
            }, 500);
        },
        async getDptData(id) {
            const user = this.$store.getters.userInfo;

            // 获取公司列表
            const res = await getDeptListByUser();
            this.depList = res.data;
        },
        async companyChange(e) {

            const user = this.$store.getters.userInfo;
            // 获取部门列表
            const res1 = await getDepartmentTree({ ancestors: e || user.companyId, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
            const res = await getMainRoadInfoList({ companyId: e })
            this.lxList = res.rows;
            const res2 = await droneMachineList({ companyId: e })
            this.cllist = res2.rows;
        },

        // 巡查人员列表
        async getxcbzData(id) {
            const user = this.$store.getters.userInfo;
            const res = await getUserList({
                pageNum: 1,
                pageSize: 100,
                // roleKey: "lwxc",
                roleKeyStr: "lwxc,xcbz",
                deptId: id || user.dept.deptId,
            });
            this.xcbzList = res.rows;
        },
        submitForm(formName) {
            this.debounce = true

            this.$refs[formName].validate(async (valid) => {
                if (valid) {
                    const param = { ...this.ruleForm };
                    param.pfStatus = this.pfStatus
                    // if(!param.orgId) param.orgId = param.companyId
                    setTimeout(() => {
                        this.debounce = false
                    }, 1000);
                    let res = "";
                    if (this.edit) {
                        res = await updateDrone(param);
                    } else {
                        res = await addDroneWork(param);
                    }
                    if (res.code == 200) {
                        this.$message.success(
                            this.edit ? "无人机任务编辑成功!" : "无人机任务创建成功!"
                        );
                        this.resetForm("queryForm");
                    }
                } else {
                    return false;
                }
            });
        },
        resetForm(formName) {
            this.$refs[formName].resetFields();
            // if (this.edit) {
            this.$router.go(-1);
            // }
        },
    },
};
</script>



<style>
.cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}
</style>



<style lang="scss" scoped>
.w_w.el-input.el-input--medium.is-disabled ::v-deep input {
    width: 217px;
}

.app-container {
    background-color: #ecf0f4;

    .basic-information,
    .patrol-information {
        background-color: #fff;
        margin-bottom: 25px;

        .title {
            width: 108px;
            height: 32px;
            line-height: 32px;
            background: #FDEAE3;
            border-radius: 4px;
            text-align: center;
            border-bottom-right-radius: 999px;
            margin-bottom: 15px;
            position: relative;

            &::after {
                display: block;
                content: '';
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
                width: 3px;
                height: 40%;
                background-color: #FF7800;
            }
        }
    }

    .patrol-information {
        .title {
            width: 156px;
        }
    }

    .btn-group {
        display: flex;
        justify-content: center;
        align-items: center;
    }
}
</style>