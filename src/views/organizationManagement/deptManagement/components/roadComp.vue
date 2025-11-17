<template>
    <div class="road_comp">
        <el-button type="primary" style="margin-bottom: 15px;" @click="setAdd" v-hasPermi="['system:road:add']">新增</el-button>
        <el-button type="primary" style="margin-bottom: 15px;" @click="handleExport">导出</el-button>
        <vxe-grid :pager-config="table.page" border resizable auto-resize height="700" @page-change="handlePageChange"
            :loading="table.loading" :columns="columns" :data="table.datas">


            
            <template #operation="{ row }" >
                <div v-hasPermi="['system:road:add']">
                    <el-button type="text" @click="handleEdit(row)">修改</el-button>
                </div>
               
                <!-- <el-button type="text" @click="handleDel(row)">删除</el-button> -->
            </template>

        </vxe-grid>


        <el-dialog class="road_dialog" :visible.sync="isShowAdd" size="full" width="80%" :title="title" top="20vh">
            <div v-loading="roadLoading">
                <el-form ref="form" :model="form" :rules="rules" label-width="100px">

                    <div class="title">
                        基本信息
                    </div>
                    <el-row>
                        <el-col :span="8">
                            <el-form-item label="单位名称：" prop="companyId">
                                <el-select v-model="form.companyId" clearable placeholder="请选择" @change="setZDID">
                                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                        :value="item.deptId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>


                        <el-col :span="8">
                            <el-form-item label="负责部门" prop="deptId">
                                <el-cascader v-model="form.deptId" ref="cascader" popper-class="cascader"
                                    :key="cascaderKey" :options="DWList" @change="handleChange"
                                    :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                    expand-trigger="hover"></el-cascader>
                            </el-form-item>
                        </el-col>



                    </el-row>


                    <div class="title">
                        负责路段
                    </div>
                    <div v-hasPermi="['system:road:add']">
                        <el-button type="primary" plain @click="handleAdd()" v-if="!isEdit">添加</el-button>
                    </div>
                    <el-row style="padding: 15px 0;">
                        <el-table :data="form.roadList" border :span-method="spanMethod">

                            <el-table-column prop="rId" label="名称" width="200" align="center">
                                <template slot-scope="scope">
                                    <el-select @change="roadIdChang($event, scope.row.id)" v-model="scope.row.rId"
                                        clearable placeholder="请选择">
                                        <el-option v-for="(item, index) in roadNameList" :key="index"
                                            :label="item.label" :value="item.value"></el-option>
                                    </el-select>
                                </template>
                            </el-table-column>

                            <!-- <el-table-column prop="direction" label="方向" width="150" align="center">
                                <template slot-scope="scope">
                                    <el-select v-model="scope.row.direction" clearable placeholder="请选择">
                                        <el-option v-for="(item, index) in scope.row.directionList" :key="index"
                                            :label="item.label" :value="item.label"></el-option>
                                    </el-select>
                                </template>
                            </el-table-column> -->

                            <el-table-column prop="startLocationKm" label="起点桩号" align="center">
                                <template slot-scope="scope">
                                    <el-row>
                                        <el-col :span="12">
                                            <el-input @change="changeLocation($event, scope.$index)" placeholder="请输入"
                                                oninput="value=value.replace(/[^0-9]/g,'')"
                                                v-model="scope.row.startLocationKm" class="x_w_l">
                                                <template slot="prepend">K</template>
                                            </el-input>
                                        </el-col>
                                        <el-col :span="12">
                                            <el-input @change="changeLocation($event, scope.$index)" class="x_w_l"
                                                placeholder="请输入" oninput="value=value.replace(/[^0-9\.]/g,'')"
                                                v-model="scope.row.startLocationM">
                                                <template slot="prepend">+</template>
                                            </el-input>
                                        </el-col>
                                    </el-row>
                                </template>

                            </el-table-column>

                            <el-table-column prop="endLocationKm" label="终点桩号" align="center">
                                <template slot-scope="scope">
                                    <el-row>
                                        <el-col :span="12">
                                            <el-input @change="changeLocation($event, scope.$index)" class="x_w_l"
                                                placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                                                v-model="scope.row.endLocationKm">
                                                <template slot="prepend">K</template>
                                            </el-input>
                                        </el-col>
                                        <el-col :span="12">
                                            <el-input @change="changeLocation($event, scope.$index)" class="x_w_l"
                                                placeholder="请输入" oninput="value=value.replace(/[^0-9\.]/g,'')"
                                                v-model="scope.row.endLocationM">
                                                <template slot="prepend">+</template>
                                            </el-input>
                                        </el-col>
                                    </el-row>

                                </template>
                            </el-table-column>

                            
                            <el-table-column prop="endLocationKm" label="上行" align="center" width="140">
                                <template slot-scope="scope">
                                    <el-row>
                                        <el-col :span="24">
                                            <el-input  class="x_w_l"
                                                placeholder="请输入" 
                                                v-model="scope.row.upDirection">
                                            </el-input>
                                        </el-col>
                                    </el-row>

                                </template>
                            </el-table-column>
                            <el-table-column prop="endLocationKm" label="下行" align="center" width="140">
                                <template slot-scope="scope">
                                    <el-row>
                                        <el-col :span="24">
                                            <el-input  class="x_w_l"
                                                placeholder="请输入" 
                                                v-model="scope.row.downDirection">
                                            </el-input>
                                        </el-col>
                                    </el-row>

                                </template>
                            </el-table-column>



                            <el-table-column prop="startLocationName" label="起终点名称" width="200" align="center">
                                <template slot-scope="scope">
                                    <el-row>
                                        <el-col :span="12">
                                            <el-input class="x_w_l" placeholder="请输入"
                                                v-model="scope.row.startLocationName">-

                                            </el-input>
                                        </el-col>
                                        <el-col :span="12">
                                            <el-input class="x_w_l" placeholder="请输入"
                                                v-model="scope.row.endLocationName">

                                            </el-input>
                                        </el-col>
                                    </el-row>

                                </template>
                            </el-table-column>

                            <!-- <el-table-column fixed prop="centerLocation" label="中心桩号" width="100" align="center">
                            <template slot-scope="scope">
                                <el-input v-model="scope.row.centerLocation"></el-input>
                            </template>
                        </el-table-column> -->

                            <el-table-column prop="totalMileage" label="里程数(km)" width="130" align="center">
                                <template slot-scope="scope">
                                    <el-input v-model="scope.row.totalMileage"></el-input>


                                </template>
                            </el-table-column>


                        
                                <el-table-column label="操作" width="90" align="center">
                                        <template slot-scope="scope">
                                            <div v-hasPermi="['system:road:add']">
                                            <el-button @click="handleDelRamp(scope.row)" type="text" size="small">删除</el-button>
                                        </div>
                                        </template>
                                </el-table-column>
                        </el-table>


                    </el-row>

                    <div class="btn-group" style="display: flex; justify-content: center;">
                        <el-button @click="isShowAdd = false">取消</el-button>
                        <el-button type="primary" @click="handleSubmit('form')">确定</el-button>
                    </div>

                </el-form>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { deptManagementRoadList, getDeptListByUser, getDepartmentList } from "@/api/common";
import { saveDeptRoadInfo, getDeptRoadInfoByDeptId, reqMainRoadInfoDel, mainRoadInfoQuery,addDeptRoad,editDeptRoad} from "@/api/propertyInfo";
import {
    reqTVehicleInfoDel,
} from '@/api/organizationManagement'
import { deepCopy } from '@/utils/utils'
const detailsDialog = () => import("../../unitDetails/vehicleInfo/details.vue");
export default {
    components: { detailsDialog },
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
        },
        // 'form.roadList': {
        //     handler(newVal, o) {
        //         newVal.map(t => {
        //             t.totalMileage = this.mainRoadDistance(t)
        //             t.centerLocation = this.setCenterLocation(t)
        //         })

        //     },
        //     deep: true
        // }
    },
    data() {
        return {

            isEdit:false,//是否是编辑
            roadLoading: false,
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
                    title: "公司名称",
                    field: "companyDesc",
                    align: "center",
                },
                {
                    title: "部门名称",
                    field: "orgDesc",
                    align: "center",
                },
                {
                    title: "管辖路线编号及名称",
                    field: "roadDesc1",
                    align: "center",
                },
                // {
                //     title: "路段方向",
                //     field: "direction",
                //     align: "center",
                // },
                {
                    title: "上行",
                    field: "upDirection",
                    align: "center",
                },
                {
                    title: "下行",
                    field: "downDirection",
                    align: "center",
                },
                {
                    title: "管辖起止点名称",
                    field: "startEndPointName",
                    align: "center",
                },
                {
                    title: "管辖起点桩号",
                    field: "startLineDesc",
                    align: "center",
                },

                {
                    title: "管辖终点桩号",
                    field: "endLineDesc",
                    align: "center",
                },

                {
                    title: "管辖主线里程(公里)",
                    field: "mainRoadDistance",
                    align: "center",
                },

                {
                    title: "连接线、枢纽、匝道里程(公里)",
                    field: "nonMainRoadMileage",
                    align: "center",
                },


                {
                    title: "操作",
                    // field: "companyName",
                    slots: { default: 'operation' },
                    align: "center",
                },
            ],

            // 图片弹窗
            imgDialogVisible: false,
            imgUrl: '',

            // 添加弹窗
            isShowAdd: false,
            // 弹窗标题
            title: '',

            // 弹窗数据
            form: {
                companyId: '',
                deptId: '',
                roadList: [
                    {
                        rId: "",
                        startLocationKm: "",
                        startLocationM: "",
                        endLocationKm: "",
                        endLocationM: "",
                        startLocationName: "",
                        endLocationName: "",
                        centerLocation: "",
                        totalMileage: "",
                        direction: '',
                        id: Date.now(),
                        // 方向集合
                        directionList: [],
                    },
                ],
            },

            // 方向集合
            // directionList: [],

            // 公司数据
            depList: [],
            // 部门数据
            DWList: [],
            cascaderKey: 0,

            // 列表数据(用来拷贝table.datas)
            dataList: [],

            // 弹窗表格的路段集合
            roadNameList: [],

            // 传给详情页的数据(只用到了公司名称)
            crow: {},

            // 表单校验
            rules: {
                companyId: [
                    { required: true, message: "请选择单位名称", trigger: "change" }
                ],
                deptId: [
                    { required: true, message: "请选择负责部门", trigger: "change" }
                ],


            }
        };
    },

    mounted() {
        getDeptListByUser().then(res => {
            this.depList = res.data;
        })
    },

    methods: {
        // 合并行
        spanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 0) { // Only for the rId column
                if (rowIndex > 0 && this.form.roadList[rowIndex].rId === this.form.roadList[rowIndex - 1].rId) {
                    return { rowspan: 0, colspan: 0 }; // Hide this cell
                }
                // Calculate rowspan
                let rowspan = 1;
                for (let i = rowIndex + 1; i < this.form.roadList.length; i++) {
                    if (this.form.roadList[i].rId === row.rId) {
                        rowspan++;
                    } else {
                        break;
                    }
                }
                return { rowspan, colspan: 1 };
            }
            return { rowspan: 1, colspan: 1 };
        },
        // 桩号位置改变-计算里程
        changeLocation(e, index) {
            this.form.roadList[index].totalMileage = this.mainRoadDistance(this.form.roadList[index])
        },

        // 计算中心桩号(废弃)
        setCenterLocation(t) {
            let num = ''
            if (t.endLocationKm && t.endLocationM && t.startLocationKm && t.startLocationM) {
                num = (t.endLocationKm * 1 + t.endLocationM / 1000) + (t.startLocationKm * 1 + t.startLocationM / 1000)
            }
            return (num / 2).toFixed(4)
        },

        // 计算出主线里程
        mainRoadDistance(t) {
            let num = ''
            if (t.endLocationKm && t.endLocationM && t.startLocationKm && t.startLocationM) {
                num = (t.endLocationKm * 1 + t.endLocationM / 1000) - (t.startLocationKm * 1 + t.startLocationM / 1000)
            }

            return Math.abs(num).toFixed(4);
        },

        // 重置
        reset() {
            this.form = {
                companyId: '',
                deptId: '',
                roadList: [
                    {
                        rId: "",
                        startLocationKm: "",
                        startLocationM: "",
                        endLocationKm: "",
                        endLocationM: "",
                        startLocationName: "",
                        endLocationName: "",
                        centerLocation: "",
                        totalMileage: "",
                        direction: '',
                        id: Date.now(),
                        // 方向集合
                        directionList: [],
                    },
                ],
            }
        },

        // 路段选择
        roadIdChang(e, id) {
            let index = -1
            // 清空方向选择
            this.form.roadList.map((t, i) => {
                if (t.id == id) {
                    t.direction = ''
                    index = i
                }
            })

            if (!e) {
                return
            }
            
            // 从列表拿方向
            this.dataList.map(t => {
                if (t.id == e) {
                    this.form.roadList[index].directionList = [
                        {
                            label: t.endDirection,
                        },
                        {
                            label: t.startDirection
                        }
                    ].filter(item => item.label) //过滤掉lable为null的




                    // 设置开始桩号和结束桩号
                    this.form.roadList[index].startLocationKm = t.startLineKmLevel
                    this.form.roadList[index].startLocationM = t.startLineMLevel
                    this.form.roadList[index].endLocationKm = t.endLineKmLevel
                    this.form.roadList[index].endLocationM = t.endLineMLevel

                    // 设置起止点名称
                    this.form.roadList[index].startLocationName = t.startLocationDesc
                    this.form.roadList[index].endLocationName = t.endLocationDesc

                    // 设置里程数
                    this.form.roadList[index].totalMileage = t.totalMileage || t.mainRoadDistance || this.mainRoadDistance(this.form.roadList[index])
                }
            })


            let obj = this.form.roadList.find(t => t.rId == e)

            if (obj) {
                let data = deepCopy(obj)
                data.id = Date.now()
                // this.form.roadList.push(data);
            }


        },
        // 导出
        handleExport() {
            let queryParams = {
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: this.deptId,
            }
            this.download('/roadProducts/mainRoadInfo/export', {
                ...queryParams
            }, `路段管理_${new Date().getTime()}.xlsx`)
        },

        // 弹窗提交方法
        handleSubmit(formName) {

            this.$refs[formName].validate((valid) => {

                if (valid) {
                    let flag = false

                    // 所有路段集合都需要加一个部门id去关联
                    this.form.roadList = this.form.roadList.map(t => {
                        t.deptId = this.form.deptId;
                        // 存在问题  t.roadName 有可能传{}
                        if (!t.roadName || typeof t.roadName === 'object') {
                            t.roadName = undefined
                        }
                        // 表单验证
                        if (!t.rId) {
                            flag = '请选择名称'
                        }else if (t.startLocationKm === null || t.startLocationKm === undefined || t.startLocationKm=== '' || t.startLocationM === null || t.startLocationM === undefined || t.startLocationM ==='') {
                            flag = '请填写完整的起点桩号'
                        } else if (t.endLocationKm === null||  t.endLocationKm === undefined ||  t.endLocationKm === '' || t.endLocationM === null || t.endLocationM === undefined || t.endLocationM === '') {
                            flag = '请填写完整的终点桩号'
                        }


                        // 把用来做标识的id和方向集合去掉
                        let obj = {
                            ...t
                        }
                        // delete obj.id
                        delete obj.directionList
                        return obj

                    })


                    // 验证判断 如果有不满足 需要提醒
                    if (flag) {
                        this.$message.warning(flag)
                        return
                    }

                    if(this.isEdit){
                        editDeptRoad(this.form).then(res => {
                        if (res.code == 200) {
                            this.handleQuery()
                            this.isShowAdd = false
                            this.$message.success('已提交')

                        }
                    }).catch((err) => {
                        this.$message.error(err)
                    })
                    }else{
                        if(this.form.roadList && this.form.roadList.length>0){
                            this.form.roadList.forEach((i)=>{
                                delete i.id
                            })
                        }
                        addDeptRoad(this.form).then(res => {
                        if (res.code == 200) {
                            this.handleQuery()
                            this.isShowAdd = false
                            this.$message.success('已提交')

                        }
                    }).catch((err) => {
                        this.$message.error(err)
                    })
                    }

                }
            })


        },

        // 删除弹窗表格中的某一条
        handleDelRamp(item) {
            // 剩一条数据时就不能删除
            if (this.form.roadList.length == 1) return;

            // 找到对应数据的索引
            var index = this.form.roadList.indexOf(item)
            if (index !== -1) {
                this.form.roadList.splice(index, 1)
            }

        },

        // 弹窗 负责路段添加按钮
        handleAdd(row) {
            // console.log(row);
            let obj = {
                rId: "",
                startLocationKm: "",
                startLocationM: "",
                endLocationKm: "",
                endLocationM: "",
                startLocationName: "",
                endLocationName: "",
                centerLocation: "",
                totalMileage: "",
                direction: '',
                id: Date.now(),
                // 方向集合
                directionList: [],
            }
            this.form.roadList.push(obj);
        },
        // 部门级联选择器
        handleChange(e) {
            this.getMainRoadInfoList(this.form.companyId,e)
            if (this.$refs.cascader) {
                this.$refs.cascader.dropDownVisible = false
            }

            if (!e) {
                return
            }

            // this.getRoadNameList(e)
        },
        async setZDID(v) {
            this.form.deptId = null;
            // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
            this.cascaderKey++
            if (!v) {
                return
            }
            const res1 = await getDepartmentList(v);
            this.DWList = res1.data || [];

            // this.getMainRoadInfoList(v)

        },
        // 获取台账主线路段列表
        async getMainRoadInfoList(id,orgId) {
            let { rows } = await mainRoadInfoQuery({
                pageNum: 1,
                pageSize: 100,
                companyId: id,
                otherOrgId:orgId
            })

            this.dataList = rows
            this.roadNameList = []
            // 路段从主线列表接口拿
            this.dataList.map(t => {
                this.roadNameList.push({
                    label: t.roadDesc + (t.startEndPointName ? `(${t.startEndPointName})` : ''),
                    value: t.id,
                })
            })
        },

        // 获取管辖路段列表
        async getRoadNameList(v) {

            const res2 = await deptManagementRoadList({
                pageNum: 1,
                pageSize: 100,
                ancestors: v,
            })


            this.dataList = res2.rows
            this.roadNameList = []
            // 路段从主线列表接口拿
            this.dataList.map(t => {
                this.roadNameList.push({
                    label: t.roadDesc + (t.startEndPointName ? `(${t.startEndPointName})` : ''),
                    value: t.id,
                })
            })
        },

        // 新增按钮
        async setAdd() {
            this.isEdit = false
            this.isShowAdd = true;
            this.title = '新增'
            this.reset()
            this.getMainRoadInfoList()
        },
        // 列表删除按钮
        handleDel(row) {
            this.$confirm(`确定删除该条数据吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {
                    reqMainRoadInfoDel(row.id)
                        .then((res) => {
                            // console.log({
                            //   res: res,
                            // });
                            if (res.code == 200) {
                                this.$message({
                                    message: "删除成功!",
                                    type: "success",
                                });
                                this.handleQuery();
                            }
                        })
                        .catch((err) => {
                            console.log(err);
                        });
                })
                .catch(() => { });
        },
        // 列表修改按钮
        handleEdit(row) {
            this.isEdit = true
            this.reset()
            this.isShowAdd = true;
            this.title = '修改'
            this.roadLoading = true
            getDeptRoadInfoByDeptId(row.orgId).then(async (res) => {
                this.form = res.data
                const res1 = await getDepartmentList(this.form.companyId);
                this.DWList = res1.data || [];
                
                // console.log(this.form);

                // 判断是否有公司id 没有部门id  然后去获取路段信息
                // if (this.form.companyId && !this.form.deptId) {
                //     this.getRoadNameList(this.form.companyId)
                // } else if (this.form.deptId) {
                //     //  只要有部门id就传部门id
                //     this.getRoadNameList(this.form.deptId)

                // }

                if (this.form.companyId) {
                    // 更新this.dataList
                    await this.getMainRoadInfoList(this.form.companyId,row.orgId)

                }

                // 拿到的路段列表判断一下 是否选择了路段 如果选择了路段 那方向列表需要对应赋值
                // this.form.roadList.map((t, i) => {
                //     this.dataList.map(item => {
                //         if (t.rId == item.id) {

                //             let arr = [
                //                 {
                //                     label: item.endDirection
                //                 },

                //                 {
                //                     label: item.startDirection
                //                 }
                //             ]

                //             this.$set(t, 'directionList', arr)


                //             t.startLocationKm = item.startLineKmLevel
                //             t.startLocationM = item.startLineMLevel
                //             t.endLocationKm = item.endLineKmLevel
                //             t.endLocationM = item.endLineMLevel
                //         }

                //     })


                //     // 设置里程数
                //     t.totalMileage = t.totalMileage || this.mainRoadDistance(t)


                // })


                this.roadLoading = false


            })


        },
        // 设置图片路径
        setImgUrl(row) {
            return row.vehiclePic ? process.env.VUE_APP_BASE_API + row.vehiclePic : '';
        },
        // 点击图片
        setFD(row) {
            this.imgUrl = process.env.VUE_APP_BASE_API + row.vehiclePic;
            this.imgDialogVisible = true;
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
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: n || this.deptId,
            }
            deptManagementRoadList(queryParams).then(response => {
                this.table.datas = response.rows;
                this.dataList = response.rows
                this.roadNameList = []
                
                // 路段从主线列表接口拿
                response.rows.map(t => {
                    this.roadNameList.push({
                        label: t.roadDesc + (t.startEndPointName ? `(${t.startEndPointName})` : ''),
                        value: t.id,
                    })
                })

                this.table.page.total = response.total;
                this.table.loading = false;
            }
            );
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

.road_dialog .el-dialog__body {
    padding-top: 15px;
    border-top: 1px solid #ccc;
    box-sizing: border-box;
}

.road_dialog .el-dialog:not(.is-fullscreen) {
    margin-top: 20vh !important;
}
</style>



<style lang="scss" scoped>
.road_comp {


    .road_dialog {

        .title {
            color: #000;
            font-weight: bold;
            position: relative;
            margin-bottom: 10px;

            &::before {
                display: block;
                content: '';
                position: absolute;
                left: -10px;
                top: 2px;
                width: 5px;
                height: 85%;
                background-color: #3280f5;
            }
        }
    }
}
</style>