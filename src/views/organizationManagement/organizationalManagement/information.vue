<template>
    <div class="information" style="padding: 25px">
        <el-form :inline="true" ref="ruleForm" :model="formInline" class="demo-form-inline">
            <el-form-item label="公司名称：" prop="companyId" label-width="100px">
                <el-select v-model="formInline.companyId" clearable @change="changeCompany" placeholder="请选择">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                        :value="item.deptId"></el-option>
                </el-select>
            </el-form-item>
        </el-form>

        <!-- <companyInfo :currentData="currentData"></companyInfo> -->

        <div class="card-box" id="first">
            <div class="card-title-box">
                <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
                <div class="card-title-text">公司部门信息</div>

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

                <el-table :data="tableData.companyDeptList" border :loading="loading" row-key="companyId"
                    :header-cell-style="{ background: '#eef6fa' }">
                    <el-table-column prop="deptName" label="部门名称" />
                    <el-table-column prop="deptFunctions" label="部门职能" />
                    <el-table-column prop="deptAddress" label="办公驻地">
                        <template slot-scope="scope">
                            <p v-show="!editStatus">
                                {{ scope.row.deptAddress }}
                            </p>
                            <el-input v-show="editStatus" @change='setFocus(scope.row, "deptId", "deptAddress")'
                                v-model="scope.row.deptAddress" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="principal" label="负责人">
                        <template slot-scope="scope">
                            <p v-show="!editStatus">
                                {{ scope.row.principal }}
                            </p>
                            <el-input v-show="editStatus" @change='setFocus(scope.row, "deptId", "principal")'
                                v-model="scope.row.principal" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="contactInformation" label="联系方式">
                        <template slot-scope="scope">
                            <p v-show="!editStatus">
                                {{ scope.row.contactInformation }}
                            </p>
                            <el-input v-show="editStatus" @change='setFocus(scope.row, "deptId", "contactInformation")'
                                v-model="scope.row.contactInformation" />
                        </template>

                    </el-table-column>
                    <el-table-column prop="deptPersonCount" label="公司部门人数" />
                    <el-table-column prop="subDeptCount" label="所辖机构数" />
                    <el-table-column prop="subDeptPersonCount" label="所辖机构人数" />
                    <el-table-column prop="remark" label="备注">
                        <template slot-scope="scope">
                            <p v-show="!editStatus">
                                {{ scope.row.remark }}
                            </p>
                            <el-input v-show="editStatus" @change='setFocus(scope.row, "deptId", "remark")'
                                v-model="scope.row.remark" />
                        </template>
                    </el-table-column>
                </el-table>
            </div>

        </div>

        <div class="card-box" id="second">
            <div class="card-title-box">
                <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
                <div class="card-title-text">巡查中队信息</div>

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
                <el-table :data="tableData.patrolList" border :loading="loading" row-key="companyId"
                    :header-cell-style="{ background: '#eef6fa' }">
                    <el-table-column prop="orgDesc" label="部门名称" />
                    <el-table-column prop="orgDesc" label="所辖机构" />
                    <el-table-column prop="deptFunctions" label="机构职能" />
                    <el-table-column prop="location" label="办公驻地">
                        <template slot-scope="scope">
                            <p v-show="!editStatus2">
                                {{ scope.row.location }}
                            </p>
                            <el-input v-show="editStatus2" @change='setFocus(scope.row, "orgDesc", "location")'
                                v-model="scope.row.location" />
                        </template>
                    </el-table-column>

                    <el-table-column prop="midUserName" label="中队长">
                        <template slot-scope="scope">
                            <p v-show="!editStatus2">
                                {{ scope.row.midUserName }}
                            </p>
                            <el-input v-show="editStatus2" @change='setFocus(scope.row, "orgDesc", "midUserName")'
                                v-model="scope.row.midUserName" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="phone" label="联系方式">
                        <template slot-scope="scope">
                            <p v-show="!editStatus2">
                                {{ scope.row.phone }}
                            </p>
                            <el-input v-show="editStatus2" @change='setFocus(scope.row, "orgDesc", "phone")'
                                v-model="scope.row.phone" />
                        </template>

                    </el-table-column>
                    <el-table-column prop="deptPersonCount" label="管辖路线编号及名称">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.roadCode }} {{ t.roadDesc }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="startLocationDesc" label="管辖起点名称">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLocationDesc }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="管辖起点桩号">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLineKmLevel }} + {{ t.startLineMLevel }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="管辖终点桩号">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.endLineKmLevel }} + {{ t.endLineMLevel }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="管辖总里程(km)">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.sumManagerRoadDistance }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="主线里程(km)">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.mainRoadDistance }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="匝道、连接线里程(km)">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.rampLineDistance }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="deptPersonCount" label="人员数量" />
                    <el-table-column prop="deptVehicleCount" label="车辆数量" />

                    <el-table-column prop="remark" label="备注">
                        <template slot-scope="scope">
                            <p v-show="!editStatus2">
                                {{ scope.row.remark }}
                            </p>
                            <el-input v-show="editStatus2" @change='setFocus(scope.row, "orgDesc", "remark")'
                                v-model="scope.row.remark" />
                        </template>
                    </el-table-column>
                </el-table>
            </div>

        </div>


        <div class="card-box" id="thirda">
            <div class="card-title-box">
                <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
                <div class="card-title-text">清障中队信息</div>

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
                <el-table :data="tableData.clearanceList" border :loading="loading" row-key="companyId"
                    :header-cell-style="{ background: '#eef6fa' }">
                    <el-table-column prop="orgDesc" label="部门名称" />
                    <el-table-column prop="orgDesc" label="所辖机构" />
                    <el-table-column prop="deptFunctions" label="机构职能" />
                    <el-table-column prop="location" label="办公驻地">
                        <template slot-scope="scope">
                            <p v-show="!editStatus3">
                                {{ scope.row.location }}
                            </p>
                            <el-input v-show="editStatus3" @change='setFocus(scope.row, "orgDesc", "location")'
                                v-model="scope.row.location" />
                        </template>
                    </el-table-column>

                    <el-table-column prop="midUserName" label="中队长">
                        <template slot-scope="scope">
                            <p v-show="!editStatus3">
                                {{ scope.row.midUserName }}
                            </p>
                            <el-input v-show="editStatus3" @change='setFocus(scope.row, "orgDesc", "midUserName")'
                                v-model="scope.row.midUserName" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="phone" label="联系方式">
                        <template slot-scope="scope">
                            <p v-show="!editStatus3">
                                {{ scope.row.phone }}
                            </p>
                            <el-input v-show="editStatus3" @change='setFocus(scope.row, "orgDesc", "phone")'
                                v-model="scope.row.phone" />
                        </template>

                    </el-table-column>
                    <el-table-column prop="" label="管辖路线编号及名称">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.roadCode }} {{ t.roadDesc }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="startLocationDesc" label="管辖起点名称">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLocationDesc }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="管辖起点桩号">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.startLineKmLevel }} + {{ t.startLineMLevel }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="管辖终点桩号">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.endLineKmLevel }} + {{ t.endLineMLevel }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="管辖总里程(km)">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.sumManagerRoadDistance }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="主线里程(km)">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.mainRoadDistance }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="" label="匝道、连接线里程(km)">
                        <template slot-scope="scope">
                            <p v-for="t in scope.row.roadList" :key="t.id">
                                {{ t.rampLineDistance }}
                            </p>
                        </template>
                    </el-table-column>

                    <el-table-column prop="deptPersonCount" label="人员数量" />
                    <el-table-column prop="deptVehicleCount" label="车辆数量" />

                    <el-table-column prop="remark" label="备注">
                        <template slot-scope="scope">
                            <p v-show="!editStatus3">
                                {{ scope.row.remark }}
                            </p>
                            <el-input v-show="editStatus3" @change='setFocus(scope.row, "deptId", "remark")'
                                v-model="scope.row.remark" />
                        </template>
                    </el-table-column>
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
    updateDept
} from "@/api/organizationManagement";
export default {
    components: { companyInfo },
    data() {
        return {
            // 是否编辑
            editStatus: false,
            editStatus2: false,
            editStatus3: false,
            showCont: {
                first: true,
                second: false,
                thirda: false,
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
            loading: true
        };
    },

    created() {
        this.curretnCompany = this.$store.getters.userInfo;
        this.initData();
    },
    methods: {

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

        // 参数二:标识id  参数三:要修改的字段
        setFocus(row, identificationId, label) {
            this.tableData.companyDeptList.map(t => {
                if (t[identificationId] == row[identificationId]) {
                    t[label] = row[label]
                }
            })

        },

        // 收起展开按钮操作
        swichButton(tag) {
            this.showCont[tag] = !this.showCont[tag];
        },

        async initData() {

            const res2 = await getDeptListByUser();
            this.depList = res2.data;
            this.depList.map(t => {
                if (t.deptId == this.curretnCompany.companyId) {
                    this.formInline.companyId = t.deptId
                    this.changeCompany(this.curretnCompany.companyId)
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
            this.loading = false

            // console.log( this.tableData);


            // console.log(this.currentData);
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