<template>
    <div class="information" style="padding: 25px">
        <el-form :inline="true" ref="ruleForm" :model="formInline" class="demo-form-inline">
            <el-form-item label="公司名称：" prop="companyId" label-width="100px">
                <el-select :disabled="isChoice" v-model="formInline.companyId" clearable @change="changeCompany"
                    placeholder="请选择">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                        :value="item.deptId"></el-option>
                </el-select>
            </el-form-item>

            <div class="btn_export" style="float: right;margin-right: 35px;">
                <el-button type="primary" @click="$router.back(-1)">返回</el-button>
                <el-button type="primary" @click="exportFn">导出</el-button>
            </div>
        </el-form>

        <!-- <companyInfo :currentData="currentData"></companyInfo> -->

        <div class="card-box" id="first">
            <div class="card-title-box">
                <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
                <div class="card-title-text">路网运行保障部信息</div>

                <div class="card-title-button" @click="swichButton('first')">
                    <el-button type="primary" icon="el-icon-caret-top" text v-show="showCont.first">
                        收起
                    </el-button>
                    <el-button type="primary" icon="el-icon-caret-bottom" text v-show="!showCont.first">
                        展开
                    </el-button>
                </div>
            </div>
            <div class="card-cont" v-show="showCont.first">

                <el-button style="margin-bottom: 15px;" type="primary" size="small" v-show="!editStatus" icon="el-icon-edit"
                    @click="editStatus = !editStatus">编辑</el-button>

                <el-button style="margin-bottom: 15px;" type="primary" size="small" v-show="editStatus" @click="submit(1)">
                    保存
                </el-button>

                <el-table :data="tableData.companyDeptList" border :loading="loading" row-key="roadId"
                    :header-cell-style="{ background: '#eef6fa' }" class='mytable-scrollbar'>
                    <el-table-column prop="deptName" label="部门名称" align="center" />
                    <el-table-column prop="deptFunctions" label="部门职能" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.deptFunctions == '巡查、巡查、清障' ? '巡查、清障' : scope.row.deptFunctions }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="deptAddress" label="办公驻地" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus">
                                {{ scope.row.deptAddress }}
                            </div>
                            <el-input v-show="editStatus"
                                @change='setFocus(scope.row, { identificationId: "deptId", label: "deptAddress", tableLabel: "companyDeptList" })'
                                v-model="scope.row.deptAddress" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="principal" label="负责人" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus">
                                {{ scope.row.principal }}
                            </div>
                            <el-input v-show="editStatus"
                                @change='setFocus(scope.row, { identificationId: "deptId", label: "principal", tableLabel: "companyDeptList" })'
                                v-model="scope.row.principal" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="contactInformation" label="联系方式" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus">
                                {{ scope.row.contactInformation }}
                            </div>
                            <el-input v-show="editStatus"
                                @change='setFocus(scope.row, { identificationId: "deptId", label: "contactInformation", tableLabel: "companyDeptList" })'
                                v-model="scope.row.contactInformation" />
                        </template>

                    </el-table-column>
                    <el-table-column prop="deptPersonCount" label="部门/大队人数" align="center" />
                    <el-table-column prop="subDeptCount" label="所辖机构数" align="center" />
                    <el-table-column prop="subDeptPersonCount" label="所辖机构人数" align="center" />
                    <el-table-column prop="remark" label="备注" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus">
                                {{ scope.row.remark }}
                            </div>
                            <el-input v-show="editStatus"
                                @change='setFocus(scope.row, { identificationId: "deptId", label: "remark", tableLabel: "companyDeptList" })'
                                v-model="scope.row.remark" />
                        </template>
                    </el-table-column>
                </el-table>
            </div>

        </div>

        <div class="card-box" id="second">
            <div class="card-title-box">
                <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
                <div class="card-title-text">路网运行保障队信息</div>

                <div class="card-title-button" @click="swichButton('second')">
                    <el-button type="primary" icon="el-icon-caret-top" text v-show="showCont.second">
                        收起
                    </el-button>
                    <el-button type="primary" icon="el-icon-caret-bottom" text v-show="!showCont.second">
                        展开
                    </el-button>
                </div>
            </div>

            <div class="card-cont" v-show="showCont.second">
                <el-button style="margin-bottom: 15px;" type="primary" size="small" v-show="!editStatus2"
                    icon="el-icon-edit" @click="editStatus2 = !editStatus2">编辑</el-button>

                <el-button style="margin-bottom: 15px;" type="primary" size="small" v-show="editStatus2" @click="submit(2)">
                    保存
                </el-button>
                <el-table :data="tableData.patrolList" border :loading="loading" row-key="roadId"
                    :header-cell-style="{ background: '#eef6fa' }" :span-method="arraySpanMethod" class='mytable-scrollbar'>
                    <el-table-column prop="orgDesc" label="所辖路保队" width="160" align="center" />
                    <!-- <el-table-column prop="deptFunctions" label="机构职能" /> -->
                    <el-table-column prop="location" label="办公驻地" width="120" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus2">
                                {{ scope.row.location }}
                            </div>
                            <el-input v-show="editStatus2"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "location", tableLabel: "patrolList" })'
                                v-model="scope.row.location" />
                        </template>
                    </el-table-column>

                    <el-table-column prop="midUserName" label="中队长" width="80" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus2">
                                {{ scope.row.midUserName }}
                            </div>
                            <el-input v-show="editStatus2"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "midUserName", tableLabel: "patrolList" })'
                                v-model="scope.row.midUserName" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="phone" label="联系方式" width="110" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus2">
                                {{ scope.row.phone }}
                            </div>
                            <el-input v-show="editStatus2"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "phone", tableLabel: "patrolList" })'
                                v-model="scope.row.phone" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="roadDesc" width="220" align="center" label="管辖路线编号及名称">
                        <!-- <template slot-scope="scope">
                            <div style="word-wrap: break-word;" v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.roadCode }} {{ t.roadDesc }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="startEndPointName" label="管辖起止点名称" align="center" width="160">
                        <!-- <template slot-scope="scope">
                            <div  v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLocationDesc }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="startLineDesc" label="管辖起点桩号" width="130" align="center">
                        <!-- <template slot-scope="scope">
                            <div  v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLineKmLevel }} + {{ t.startLineMLevel }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="endLineDesc" label="管辖终点桩号" width="130" align="center">
                        <!-- <template slot-scope="scope">
                            <div  v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.endLineKmLevel }} + {{ t.endLineMLevel }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <!-- <el-table-column prop="" label="管辖总里程(km)">
                        <template slot-scope="scope">
                            <div  v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.sumManagerRoadDistance }}
                            </div>
                        </template>
                    </el-table-column> -->

                    <el-table-column prop="mainRoadMileage" label="管辖主线里程(公里)" width="100" align="center">
                        <!-- <template slot-scope="scope">
                            <div  v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.mainRoadDistance }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="" label="连接线、枢纽、匝道里程(公里)" width="170" align="center">
                        <!-- <template slot-scope="scope">
                            <div  v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.rampLineDistance }}
                            </div>
                        </template> -->
                        <template slot-scope="scope">
                            <div style="white-space: pre-line;">{{ scope.row.nonMainRoadMileage }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="lawEnforcementAgency" label="辖区对应执法机构" width="180" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus2">
                                {{ scope.row.lawEnforcementAgency }}
                            </div>
                            <el-input v-show="editStatus2"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "lawEnforcementAgency", tableLabel: "patrolList" })'
                                v-model="scope.row.lawEnforcementAgency" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="trafficControlAgency" label="辖区对应高速交警机构" width="170" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus2">
                                {{ scope.row.trafficControlAgency }}
                            </div>
                            <el-input v-show="editStatus2"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "trafficControlAgency", tableLabel: "patrolList" })'
                                v-model="scope.row.trafficControlAgency" />
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="人员数量" align="center" width="75">
                        <template slot-scope="scope">
                            <div @click="goPersonnel(scope.row)" style="color: #1890ff;cursor: pointer;">{{
                                scope.row.personTotal }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="" label="车辆数量" align="center" width="75">
                        <template slot-scope="scope">
                            <div @click="goVehicle(scope.row, 1)" style="color: #1890ff;cursor: pointer;">{{
                                scope.row.vehicleTotal }}</div>
                        </template>
                    </el-table-column>

                    <!-- <el-table-column prop="remark" label="备注" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus2">
                                {{ scope.row.remark }}
                            </div>
                            <el-input v-show="editStatus2"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "remark", tableLabel: "patrolList" })'
                                v-model="scope.row.remark" />
                        </template>
                    </el-table-column> -->
                </el-table>
            </div>

        </div>


        <div class="card-box" id="thirda">
            <div class="card-title-box">
                <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
                <div class="card-title-text">清障服务站点信息</div>

                <div class="card-title-button" @click="swichButton('thirda')">
                    <el-button type="primary" icon="el-icon-caret-top" text v-show="showCont.thirda">
                        收起
                    </el-button>
                    <el-button type="primary" icon="el-icon-caret-bottom" text v-show="!showCont.thirda">
                        展开
                    </el-button>
                </div>
            </div>

            <div class="card-cont" v-show="showCont.thirda">
                <el-button style="margin-bottom: 15px;" type="primary" size="small" v-show="!editStatus3"
                    icon="el-icon-edit" @click="editStatus3 = !editStatus3">编辑</el-button>

                <el-button style="margin-bottom: 15px;" type="primary" size="small" v-show="editStatus3" @click="submit(3)">
                    保存
                </el-button>
                <el-table :data="tableData.clearanceList" border :loading="loading" row-key="roadId"
                    :header-cell-style="{ background: '#eef6fa' }" :span-method="arrayClaerSpanMethod" class='mytable-scrollbar'>
                    <el-table-column prop="orgDesc" label="机构名称" align="center" width="160"/>
                    <!-- <el-table-column prop="deptFunctions" label="机构职能" /> -->
                    <el-table-column prop="location" label="办公驻地" align="center" width="120">
                        <template slot-scope="scope">
                            <div v-show="!editStatus3">
                                {{ scope.row.location }}
                            </div>
                            <el-input v-show="editStatus3"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "location", tableLabel: "clearanceList" })'
                                v-model="scope.row.location" />
                        </template>
                    </el-table-column>

                    <el-table-column prop="midUserName" label="中队长" align="center" width="80" >
                        <template slot-scope="scope">
                            <div v-show="!editStatus3">
                                {{ scope.row.midUserName }}
                            </div>
                            <el-input v-show="editStatus3"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "midUserName", tableLabel: "clearanceList" })'
                                v-model="scope.row.midUserName" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="phone" label="联系方式" align="center" width="110">
                        <template slot-scope="scope">
                            <div v-show="!editStatus3">
                                {{ scope.row.phone }}
                            </div>
                            <el-input v-show="editStatus3"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "phone", tableLabel: "clearanceList" })'
                                v-model="scope.row.phone" />
                        </template>

                    </el-table-column>
                    <el-table-column width="220" prop="roadDesc" label="管辖路线编号及名称" align="center">
                        <!-- <template slot-scope="scope">
                            <div v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.roadCode }} {{ t.roadDesc }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="startEndPointName" label="管辖起点名称" width="160" align="center">
                        <!-- <template slot-scope="scope">
                            <div v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLocationDesc }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="startLineDesc" label="管辖起点桩号" width="130" align="center">
                        <!-- <template slot-scope="scope">
                            <div v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLineKmLevel }} + {{ t.startLineMLevel }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="endLineDesc" label="管辖终点桩号"  width="130" align="center">
                        <!-- <template slot-scope="scope">
                            <div v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.endLineKmLevel }} + {{ t.endLineMLevel }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <!-- <el-table-column prop="" label="管辖总里程(km)" align="center">
                        <template slot-scope="scope">
                            <div v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.sumManagerRoadDistance }}
                            </div>
                        </template>
                    </el-table-column> -->

                    <el-table-column prop="mainRoadMileage" label="管辖主线里程(公里)" width="100" align="center">
                        <!-- <template slot-scope="scope">
                            <div v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.mainRoadDistance }}
                            </div>
                        </template> -->
                    </el-table-column>

                    <el-table-column prop="" label="连接线、枢纽、匝道里程(公里)" width="170" align="center">
                        <!-- <template slot-scope="scope">
                            <div v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.rampLineDistance }}
                            </div>
                        </template> -->
                        <template slot-scope="scope">
                            <div style="white-space: pre-line;">{{ scope.row.nonMainRoadMileage }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="lawEnforcementAgency" label="辖区对应执法机构" width="180" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus3">
                                {{ scope.row.lawEnforcementAgency }}
                            </div>
                            <el-input v-show="editStatus3"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "lawEnforcementAgency", tableLabel: "clearanceList" })'
                                v-model="scope.row.lawEnforcementAgency" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="trafficControlAgency" label="辖区对应高速交警机构" width="170" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus3">
                                {{ scope.row.trafficControlAgency }}
                            </div>
                            <el-input v-show="editStatus3"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "trafficControlAgency", tableLabel: "clearanceList" })'
                                v-model="scope.row.trafficControlAgency" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="" label="人员数量" align="center" width="75">
                        <template slot-scope="scope">
                            <div @click="goPersonnel(scope.row)" style="color: #1890ff;cursor: pointer;">{{
                                scope.row.personTotal }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="" label="车辆数量" align="center" width="75">
                        <template slot-scope="scope">
                            <div @click="goVehicle(scope.row, 2)" style="color: #1890ff;cursor: pointer;">{{
                                scope.row.vehicleTotal }}</div>
                        </template>
                    </el-table-column>

                    <!-- <el-table-column prop="companyDesc" label="部门名称" align="center" />
                    <el-table-column prop="remark" label="备注" align="center">
                        <template slot-scope="scope">
                            <div v-show="!editStatus3">
                                {{ scope.row.remark }}
                            </div>
                            <el-input v-show="editStatus3"
                                @change='setFocus(scope.row, { identificationId: "orgId", label: "remark", tableLabel: "clearanceList" })'
                                v-model="scope.row.remark" />
                        </template>
                    </el-table-column> -->
                </el-table>
            </div>

        </div>
    </div>
</template>


<script>
import { getDeptListByUser } from "@/api/common.js";
import companyInfo from '../unitDetails/common/companyInfo.vue'
import {
    getStatDept,
    updateDept,
} from "@/api/organizationManagement";
export default {
    components: { companyInfo },
    name: 'Details',
    data() {
        return {
            spanArr: [],//路网保障队需要合并的行数
            pos: 0,//路网保障队索引
            clearSpanArr: [],//清障需要合并的行数
            clearPos: 0,//清障索引
            // 是否编辑
            editStatus: false,
            editStatus2: false,
            editStatus3: false,
            showCont: {
                first: true,
                second: true,
                thirda: true,
            },
            formInline: {
                companyId: ''
            },
            // 公司列表
            depList: [],
            currentData: {},
            // 当前账号的公司数据
            curretnCompany: '',

            // 三个表格的数据
            tableData: {
                clearanceList: [],
                companyDeptList: [],
                patrolList: [],
            },
            loading: true,
            // 公司名称下拉框是否可选
            isChoice: false
        };
    },

    created() {
        this.curretnCompany = this.$store.getters.userInfo;
        this.initData();
    },
    methods: {

        // 导出方法
        exportFn() {

            let deptName = ''
            this.depList.map(t => {
                if (t.deptId == this.formInline.companyId) {
                    deptName = t.deptName
                }
            })
            this.download('/orgManager/count/statDeptExport', {
                ...this.formInline
            }, `${deptName}部门信息_${new Date().getTime()}.xlsx`)
        },

        // 点击表格跳转人员列表
        goPersonnel(data) {
            // console.log(data);
            this.$router.push({
                path: '/organizationManagement/information',
                query: {
                    orgId: data.orgId,
                    companyId: this.formInline.companyId
                }
            })
        },
        // 点击表格跳转车辆列表
        goVehicle(data, vehicleClass) {
            this.$router.push({
                // path: '/organizationManagement/vehicleManagement',
                path: '/organizationManagement/information/vehicleDetails',
                query: {
                    orgId: data.orgId,
                    companyId: this.formInline.companyId,
                    vehicleClass
                }
            })
        },

        async submit(i) {

            i == 1 ? this.editStatus = !this.editStatus : i == 2 ? this.editStatus2 = !this.editStatus2 : this.editStatus3 = !this.editStatus3

            if (!this.formInline.companyId) {
                return
            }

            let res = await updateDept(this.tableData)
            if (res.code == 200) {
                this.$message.success('保存成功')
                this.changeCompany(this.formInline.companyId)

            }
        },

        // identificationId:标识id  label:要修改的字段 tableLabel:表格数据中的哪个
        setFocus(row, { identificationId = '', label = '', tableLabel = '' }) {
            this.tableData[tableLabel].map(t => {
                if (t[identificationId] == row[identificationId]) {
                    t[label] = row[label]
                }
            })


            // 为了避免同一中队两个都有  比如一中队的机构职能是:巡查、清障   这样一个修改了 另一个也需修改 不然另一个会覆盖掉你所修改的
            if (tableLabel == 'patrolList') {
                this.tableData.clearanceList.map(t => {
                    if (t.orgId == row.orgId) {
                        t[label] = row[label]
                    }
                })
            } else if (tableLabel == 'clearanceList') {
                this.tableData.patrolList.map(t => {
                    if (t.orgId == row.orgId) {
                        t[label] = row[label]
                    }
                })
            }

        },

        // 收起展开按钮操作
        swichButton(tag) {
            this.showCont[tag] = !this.showCont[tag];
        },

        async initData() {

            const res2 = await getDeptListByUser();
            this.depList = res2.data;

            this.depList.map(t => {

                if (this.$route.query.companyId && t.deptId == this.$route.query.companyId) {
                    this.formInline.companyId = t.deptId
                    this.changeCompany(this.formInline.companyId)
                    return

                }

                if (t.deptId == this.curretnCompany.companyId) {
                    this.formInline.companyId = t.deptId
                    this.changeCompany(this.curretnCompany.companyId)
                    this.isChoice = true
                }



            })




        },

        // 公司名称下拉框事件
        async changeCompany(e) {
            this.loading = true
            let arr = this.depList.filter((item) => {
                return item.deptId == e;
            });
            this.currentData = arr[0]

            let { data } = await getStatDept(this.formInline)
            // console.log(data);

            for (const key in this.tableData) {
                this.tableData[key] = data[key]
            }
            this.getSpanArr(this.tableData.patrolList,'road')
            this.getSpanArr(this.tableData.clearanceList,'clear')
            this.loading = false

            // console.log( this.tableData);


            // console.log(this.currentData);
        },
        // 列表数据(为合并单元格做数据准备)
        getSpanArr(data,type) {
            if(type=='road'){
                this.spanArr = []
                this.pos = 0
                for (let i = 0; i < data.length; i++) {
                // 如果是第一个数据，就将列表spanArr添加一个1，表示暂时只有一个名字相同的、且将索引pos赋值为0
                if (i === 0) {
                    this.spanArr.push(1);
                    this.pos = 0
                } else {
                    // 判断当前元素与上一个元素是否相同
                    if (data[i].orgDesc === data[i - 1].orgDesc && data[i].location === data[i - 1].location&& data[i].midUserName === data[i - 1].midUserName&& data[i].phone === data[i - 1].phone) {
                        // 如果相同就将索引为 pos 的值加一
                        this.spanArr[this.pos] += 1;
                        // 且将数组添加 0 
                        this.spanArr.push(0);
                    } else {
                        // 如果元素不同了，就可以通过索引为 pos 的值知晓应该需要合并的行数
                        // 同时，我们再次添加一个值1，表示重新开始判断重复姓名的次数
                        this.spanArr.push(1);
                        // 同时 索引加一
                        this.pos = i;
                    }
                }
            }
            }
            if(type=='clear'){
                this.clearSpanArr = []
                this.clearPos = 0
                for (let i = 0; i < data.length; i++) {
                // 如果是第一个数据，就将列表spanArr添加一个1，表示暂时只有一个名字相同的、且将索引pos赋值为0
                if (i === 0) {
                    this.clearSpanArr.push(1);
                    this.clearPos = 0
                } else {
                    // 判断当前元素与上一个元素是否相同
                    if (data[i].orgDesc === data[i - 1].orgDesc && data[i].location === data[i - 1].location&& data[i].midUserName === data[i - 1].midUserName&& data[i].phone === data[i - 1].phone) {
                        // 如果相同就将索引为 pos 的值加一
                        this.clearSpanArr[this.clearPos] += 1;
                        // 且将数组添加 0 
                        this.clearSpanArr.push(0);
                    } else {
                        // 如果元素不同了，就可以通过索引为 pos 的值知晓应该需要合并的行数
                        // 同时，我们再次添加一个值1，表示重新开始判断重复姓名的次数
                        this.clearSpanArr.push(1);
                        // 同时 索引加一
                        this.clearPos = i;
                    }
                }
            }
            }
        },
        // 路网合并列表行
        arraySpanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 0 || columnIndex === 1 || columnIndex === 2|| columnIndex === 3|| columnIndex === 10|| columnIndex === 11|| columnIndex === 12|| columnIndex === 13) {
        const _row = this.spanArr[rowIndex];
        const _col = _row > 0 ? 1 : 0;
        return {
            rowspan: _row,
            colspan: _col
        }
    }
        },
        // 清障合并列表行
        arrayClaerSpanMethod({ row, column, rowIndex, columnIndex }) {
        if (columnIndex === 0 || columnIndex === 1 || columnIndex === 2|| columnIndex === 3|| columnIndex === 10|| columnIndex === 11|| columnIndex === 12|| columnIndex === 13) {
            const _row = this.clearSpanArr[rowIndex];
            const _col = _row > 0 ? 1 : 0;
        return {
            rowspan: _row,
            colspan: _col
        }
    }
        },
    },
}
</script>

<style lang="scss" scoped>
.information {
    .card-box {
        background-color: #fff;
        margin-bottom: 10px;

        .card-title-box {
            padding: 0 20px;
            height: 52px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: relative;
            border-bottom: 1px solid #eee;

            .title-icon {
                width: 4px;
                height: 25px;
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
            }

            .card-title-text {
                font-size: 16px;
                font-weight: 500;
                color: #000000;
                line-height: 52px;
            }
        }

        .card-cont {
            padding: 22px 20px;

            .table-box {
                margin-bottom: 10px;
            }
        }
    }
}

</style>