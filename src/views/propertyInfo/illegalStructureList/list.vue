  <!-- 非法建筑物列表 -->
  <template>
    <div style="margin: 20px;">
      <el-form :inline="true" label-width="130px" ref="ruleForm" :model="formInline" class="demo-form-inline">
        <div class="form-group" style="margin-top: 15px;">
          <el-row>
            <el-col :span="6">
              <el-form-item label="单位名称：" prop="companyId">
                <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="setFormZDID">
                  <el-option v-for="item in formDepList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="路产保护中队" prop="orgId">
                <el-cascader v-model="formInline.orgId" ref="cascader" popper-class="cascader" :options="formDWList"
                  @change="handleFormChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                  expand-trigger="hover"></el-cascader>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="路线名称：" prop="roadId">
                <el-select v-model="formInline.roadId" clearable placeholder="请选择">
                  <el-option v-for="item in formXLList" :key="item.id" :label="item.roadDesc"
                    :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="违法建筑物" prop="roadId">
                <el-input v-model="formInline.illegalStructure"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="责任人/单位" prop="roadId">
                <el-input v-model="formInline.personInCharge"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="监管措施" prop="roadId">
                <el-input v-model="formInline.regulatoryMeasures"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="是否抄送综合执法" prop="roadId">
                <el-select v-model="formInline.isSubmitLawEnforcement" clearable placeholder="请选择">
                  <el-option v-for="item in isSubmitLawList" :key="item.value" :label="item.label"
                    :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item>
                <el-button type="primary" @click="getData">查询</el-button>
                <el-button @click="resetForm('ruleForm')">重置</el-button>
                <el-button type="primary" @click="handleExport">导出</el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </div>


      </el-form>
      <!-- 表格数据 -->
      <div>
        <el-row style="padding: 20px 0 20px;">
          <el-button @click="setAdd" icon="el-icon-plus" type="primary"
            v-hasPermi="['propertyInfo:illegalList:add']">新增</el-button>
        </el-row>
        <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
          :pager-config="table.page" :loading="table.loading" :columns="column" :data="table.datas"
          class="mytable-scrollbar">
          <template #optionMidLineKmLevel="{ row }">
            <div> {{ row.roadCode || '' }}{{ row.roadName || '' }}</div>
            <div> K{{ row.stakeK || '' }} + {{ row.stakeM || '' }}</div>
          </template>
          <template #isWrite="{ row }">
            <div>{{ row.isSubmitLawEnforcement == 1 ? '是' : '否' }}</div>
          </template>
          <template #materials="{ row }">
            <div v-for="(item, index) in row.confirmingMaterialList" :key="item.id" class="fileName"
              @click="openVisabled(item)">{{ item.fileName || '' }}</div>
          </template>
          <template #pic="{ row }">
            <div v-if="row.scenePhotoList && row.scenePhotoList.length > 0">
              <el-image v-for="(item, index) in row.scenePhotoList" style="width: 100px; height: 100px"
                :src="imgUrl + item.fileUrl" :preview-src-list="[imgUrl + item.fileUrl]">
              </el-image>
            </div>
          </template>
          <template #option="{ row }">
            <el-button type="text" @click="handleDetail(row)">详情</el-button>
            <el-button type="text" @click="handleEdit(row)"
              v-hasPermi="['propertyInfo:illegalList:edit']">编辑</el-button>
            <el-button type="text" @click="handleDel(row)"
              v-hasPermi="['propertyInfo:illegalList:delete']">删除</el-button>
          </template>
        </vxe-grid>
      </div>

      <!-- 新增和修改表单 -->
      <el-dialog :title="Title" :visible.sync="dialogVisible" width="40%" :before-close="handleClose">
        <el-form ref="form" :model="form" label-width="160px" :rules="isDetail ? {} : rules">
          <el-form-item label="公司名称" prop="companyId">
            <el-select v-model="form.companyId" :disabled="isDetail" clearable placeholder="请选择" @change="setZDID">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="辖区路保队" prop="orgId">
            <el-cascader v-model="form.orgId" ref="cascader" :disabled="isDetail" popper-class="cascader"
              :key="cascaderKey" :options="DWList" @change="handleChange"
              :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
          </el-form-item>
          <el-form-item label="路线名称" prop="roadId">
            <el-select v-model="form.roadId" clearable :disabled="isDetail" placeholder="请选择" @change="lxChange">
              <el-option v-for="item in XLList" :key="item.id" :label="item.roadDesc" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="桩号" prop="stakeK">
            <div style="display: flex">
              <div class="accident-position">
                <el-input placeholder="公里" :disabled="isDetail" v-model="form.stakeK" style="width: 200px">
                  <template slot="prepend">K</template>
                </el-input>
              </div>
              <el-input placeholder="米" :disabled="isDetail" v-model="form.stakeM" style="width: 140px">
                <template slot="prepend">+</template>
              </el-input>
            </div>
          </el-form-item>
          <el-form-item label="违法建筑物/构筑物内容" prop="illegalStructure">
            <el-input v-model="form.illegalStructure" :disabled="isDetail"></el-input>
          </el-form-item>
          <el-form-item label="责任人/单位" prop="personInCharge">
            <el-input v-model="form.personInCharge" :disabled="isDetail"></el-input>
          </el-form-item>
          <el-form-item label="监管措施" prop="regulatoryMeasures">
            <el-input v-model="form.regulatoryMeasures" :disabled="isDetail"></el-input>
          </el-form-item>
          <el-form-item label="是否抄送综合执法" prop="isSubmitLawEnforcement">
            <el-select v-model="form.isSubmitLawEnforcement" placeholder="请选择是否抄送综合执法" style="width: 100%;"
              :disabled="isDetail">
              <el-option label="是" value="1"></el-option>
              <el-option label="否" value="0"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="补录证明材料" prop="confirmingMaterialList">
            <uploadfile :objParams="{ replaceBtn: true, newStyleClass: true }" :atmLimit="1"
              :filesList="form.confirmingMaterialList" @returnRes="_returnOverRes" @returnResDel="_returnOverResDel">
              <!-- <div class="attach_btn" v-if="!isDetail">
                上传附件
              </div> -->
              <el-button type="primary" v-if="!isDetail">上传附件</el-button>
            </uploadfile>
          </el-form-item>
          <el-form-item label="现场照片" prop="scenePhotoList" v-if="!isDetail">
            <upload class="upload_style" :filesList="form.scenePhotoList" @returnRes="_returnRes"
              @returnResDel="_returnResDel" :objParams="{ newStyle: true, atmLimit: 1 }" :isChange="true" />
          </el-form-item>
          <el-form-item label="现场照片" prop="region" v-if="isDetail">
            <el-image v-for="(item, index) in form.scenePhotoList" style="width: 100px; height: 100px"
              :src="imgUrl + item.fileUrl" :preview-src-list="[imgUrl + item.fileUrl]">
            </el-image>
          </el-form-item>
          <el-form-item v-if="!isDetail">
            <el-button type="primary" @click="onSubmit">{{ isEdit ? '修改' : '立即创建' }}</el-button>
            <el-button @click="dialogVisible = false">取消</el-button>
          </el-form-item>
        </el-form>
      </el-dialog>
      <!-- 展示印证材料 -->
      <el-dialog :visible.sync="Visible" width="70%" class="material">
        <div :style="{ height: '100%', overflow: 'auto' }">
        <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(materialUrl.split('.')[1])"
          :src="materialUrl" style="height: auto;" />
        <vue-office-excel id="print-hz" v-if="materialUrl.split('.')[1] == 'xlsx' || materialUrl.split('.')[1] == 'xls'" :src="materialUrl"
          style="height: 100%;" />
        <div v-if="['jpg', 'jpeg', 'png'].includes(materialUrl.split('.')[1])"
          style="display: flex;justify-content: center;align-items: center;">
          <el-image style="width: 400px; height: 400px;" :src="materialUrl" :preview-src-list="[materialUrl]">
          </el-image>
        </div>
        <iframe :src="materialUrl" frameborder="0" style="width: 100%; height: 100%;"
          v-if="materialUrl.split('.')[1] == 'pdf'"></iframe>
        </div>
      </el-dialog>
    </div>
  </template>

<script>
import {
  illegalStructureList,
  reqRoadCulvertInfoDel,
  illegalStructureAdd,
  illegalStructureDetail,
  illegalStructureDelete,
  illegalStructureChange,
  getRoadLineOrgList
} from "@/api/propertyInfo";
const uploadfile = () => import("@/components/upload/uploadFile");
const upload = () => import('@/components/upload/upload')
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import { getDeptListByUser, getDepartmentList } from "@/api/common.js";
export default {
  components: { uploadfile, upload,VueOfficeDocx, VueOfficeExcel,},
  data() {
    return {
      materialUrl: '',
      Visible: false,
      formXLList: [],
      formDepList: [],
      formDWList: [],
      isDetail: false,
      imgUrl: process.env.VUE_APP_BASE_API,
      isEdit: false,//是否是编辑
      Title: '新增非法建筑物',
      // 联级选择器的key
      cascaderKey: 0,
      DWList: [],
      XLList: [],
      depList: [],
      dialogVisible: false,
      isShowAdd: false,
      formInline: {
        companyId: null,
        orgId: null,
        roadId: null
      },
      table: {
        loading: false,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: "left",
          pageSizes: [10, 20, 50],
          layouts: [
            "Sizes",
            "PrevJump",
            "PrevPage",
            "Number",
            "NextPage",
            "NextJump",
            "FullJump",
            "Total",
          ],
          perfect: true,
        },
        datas: [],
      },
      rules: {
        companyId: [
          { required: true, message: '请选择公司', trigger: 'change' },
        ],
        orgId: [
          { required: true, message: '请选择辖区路保队', trigger: 'change' },
        ],
        roadId: [
          { required: true, message: '请选择路线', trigger: 'change' },
        ],
        illegalStructure: [
          { required: true, message: '请填写违法建筑物内容', trigger: 'blur' }
        ],
        personInCharge: [
          { required: true, message: '请填写责任人/单位', trigger: 'blur' }
        ],
        regulatoryMeasures: [
          { required: true, message: '请填写监管措施', trigger: 'blur' }
        ],
        stakeK: [
          { required: true, message: '请填写桩号', trigger: 'blur' }
        ],
        isSubmitLawEnforcement: [
          { required: true, message: '请选择是否抄送综合执法', trigger: 'change' },
        ],
        confirmingMaterialList: [
          { required: true, message: '请上传补录证明材料', trigger: 'blur' }
        ],
        scenePhotoList: [
          { required: true, message: '请上传现场照片', trigger: 'blur' }
        ],
      },
      column: [
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        {
          title: "路段桩号",
          // field: "orgDesc",
          slots: { default: "optionMidLineKmLevel" },
          align: "center",
        },
        {
          title: "辖区路保队",
          field: "orgName",
          align: "center",
        },
        {
          title: "违法建筑物/构筑物内容",
          field: "illegalStructure",
          align: "center",
        },
        {
          title: "责任人/单位",
          field: "personInCharge",
          align: "center",
        },
        {
          title: "记录时间",
          field: "createTime",
          align: "center",
        },
        {
          title: "监管措施",
          field: "regulatoryMeasures",
          align: "center",
        },
        {
          title: "是否抄送综合执法",
          slots: { default: "isWrite" },
          align: "center",
        },
        {
          title: "印证材料",
          slots: { default: "materials" },
          align: "center",
        },
        {
          title: "现场图片",
          slots: { default: "pic" },
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      isSubmitLawList: [
        {
          label: '是',
          value: 1
        },
        {
          label: '否',
          value: 0
        },
      ],
      form: {
        companyId: null,
        orgId: null,
        stakeK: null,
        stakeM: null,
        illegalStructure: null,
        personInCharge: '无',
        regulatoryMeasures: null,
        isSubmitLawEnforcement: null,
        confirmingMaterial: null,
        scenePhoto: null,
        confirmingMaterialList: [],
        scenePhotoList: []
      }
    };
  },

  async created() {
    this.getData();
    const res1 = await getDeptListByUser()
    this.depList = res1.data;
    this.formDepList = res1.data
  },
  methods: {
    openVisabled(e) {
      this.materialUrl = this.imgUrl + e.fileUrl
      this.Visible = true
    },
    async handleExport() {
      this.download('/roadProducts/illegalStructure/export', {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize
      }, `违建列表数据${new Date().getTime()}.xlsx`)
    },
    // 临时解决页面不及时刷新问题
    // roadChange(e){
    //   this.$forceUpdate()
    // },
    resetForm() {
      this.formInline = {
        companyId: null,
        orgId: null,
        roadId: null
      }
    },
    // 部门级联选择器
    async handleFormChange(ids) {
      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }
      this.formInline.roadId = null
      const param = {
        orgId: ids,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await getRoadLineOrgList(param);


      this.formXLList = res.rows;

    },
    async setFormZDID(v) {
      this.formInline.orgId = null;
      // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
      this.cascaderKey++
      const res1 = await getDepartmentList(v);
      this.formDWList = res1.data || [];
    },
    handleClose() {
      this.dialogVisible = false
      setTimeout(() => {
        this.isDetail = false
      }, 200)

    },
    lxChange(e) {
      let lxObj = this.XLList.find((i) => i.id = e)
      this.form.roadCode = lxObj.roadCode
      this.form.roadName = lxObj.roadDesc
    },
    // 部门级联选择器
    async handleChange(ids) {
      // this.formInline.orgId = ids ? ids[ids.length - 1] : ''
      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }
      // this.setGetList()

      const param = {
        // companyId: e,
        orgId: ids,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await getRoadLineOrgList(param);


      this.XLList = res.rows;

    },
    async onSubmit() {
      let photoArr = []
      let materArr = []
      this.form.scenePhotoList.map((item) => {
        photoArr.push(item.id)
      })
      this.form.confirmingMaterialList.map((item) => {
        materArr.push(item.attachId)
      })
      const params = { ...this.form }
      params.confirmingMaterial = materArr.join(',')
      params.scenePhoto = photoArr.join(',')
      this.$refs['form'].validate(async (valid) => {
        if (valid) {
          // 编辑
          if (this.isEdit) {
            const res = await illegalStructureChange({ ...params })
            if (res.code == 200) {
              this.$message.success('修改成功')
              this.dialogVisible = false
            }
          } else {
            // 新增
            const res = await illegalStructureAdd({ ...params })
            if (res.code == 200) {
              this.$message.success('修改成功')
              this.dialogVisible = false
            }
          }
          this.getData()
        } else {
          return false;
        }
      });
    },
    async setZDID(v) {
      // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
      this.cascaderKey++
      const res1 = await getDepartmentList(v);
      this.DWList = res1.data || [];
    },
    // 附件上传
    _returnOverRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
      };
      this.form.confirmingMaterialList.push(obj)
    },
    // 附件删除
    _returnOverResDel(items) {
      const obj = {
        name: items.name,
        attachId: items.attachId
      };
      this.form.confirmingMaterialList = this.form.confirmingMaterialList.filter(t => t.attachId != obj.attachId)
    },
    _returnRes(row) {
      row.url = this.imgUrl + row.fileUrl
      this.form.scenePhotoList.push(row);
    },
    _returnResDel(items) {
      const obj = {
        name: items.fileName,
        id: items.id,
      };
      this.form.scenePhotoList = this.form.scenePhotoList.filter(t => t.id != obj.id)
    },
    handleDel(row) {
      this.$confirm(`确定删除违法建筑物名称为 ${row.illegalStructure}的数据吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          illegalStructureDelete(row.id)
            .then((res) => {
              if (res.code == 200) {
                this.$message({
                  message: "成功!",
                  type: "success",
                });
                this.getData();
              }
            })
            .catch((err) => {
              console.log(err);
            });
        })
        .catch(() => { });
    },
    setAdd() {
      this.form = {
        companyId: null,
        orgId: null,
        stakeK: null,
        stakeM: null,
        illegalStructure: null,
        personInCharge: '无',
        regulatoryMeasures: null,
        isSubmitLawEnforcement: null,
        confirmingMaterial: null,
        scenePhoto: null,
        confirmingMaterialList: [],
        scenePhotoList: []
      }
      this.isEdit = false
      this.dialogVisible = true
    },
    async handleEdit(row) {
      const res = await illegalStructureDetail(row.id);
      if (res.code == 200) {
        this.form = res.data
        this.form.updateTime = null
        this.form.createTime = null
        if (!this.form.confirmingMaterialList) {
          this.form.confirmingMaterialList = []
        } else {
          this.form.confirmingMaterialList.forEach((item) => {
            item.name = item.fileName
          })
        }
        if (!this.form.scenePhotoList) {
          this.form.scenePhotoList = []
        } else {
          this.form.scenePhotoList.forEach((item) => {
            item.url = this.imgUrl + item.fileUrl
          })
        }
        this.setZDID(this.form.companyId)
        this.handleChange(this.form.orgId)
        this.Title = '修改非法建筑物'
        this.dialogVisible = true
        this.isEdit = true
      }
    },
    handleDetail(row) {
      this.Title = '详情'
      this.isDetail = true
      this.handleEdit(row)
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },

    async getData(data) {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await illegalStructureList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep.app-container {
  background-color: #fff;
  min-height: 0;
}

.accident-position {
  ::v-deep .el-input__inner {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
}

.fileName {
  color: #46a6ff;
  cursor: pointer;
}

::v-deep .material .el-dialog__body {
  height: 800px;
}

// .attach_btn{
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   padding: 10px;
//   background-color: rgb(24,144,255);
// }</style>
