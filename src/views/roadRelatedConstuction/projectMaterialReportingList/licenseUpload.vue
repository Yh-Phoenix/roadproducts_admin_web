<!-- 许可书上传详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <el-form :model="ruleForm" label-width="150px">
        <div class="title">许可书上传</div>

        <el-row>
          <el-col :span="9">
            <el-form-item label="施工日期" prop="date">
              <el-date-picker v-model="ruleForm.date" type="daterange" range-separator="至" start-placeholder="开始日期"
                end-placeholder="结束日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- <el-form-item label="行政许可决定书" prop="name">
          <upload :objParams="{ describe: '可上传文件，图片' }" :filesList="filesList" @returnRes="_returnRes"
            @returnResDel="_returnResDel" />
        </el-form-item> -->
        <el-row>
          <el-col :span="9">
            <el-form-item label="行政许可决定书" prop="name">
              <upload :filesList="filesList" @returnRes="_returnRes" @returnResDel="_returnResDel" />
            </el-form-item>
          </el-col>

        </el-row>

      </el-form>
    </div>

    <div class="btn">
      <el-button @click="goBack()">返回</el-button>
      <el-button type="primary" @click="submitForm()">提交</el-button>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { materialSubmit, getRoadInfo } from '@/api/roadRelatedConstuction/index.js'
const upload = () => import("@/components/upload/uploadFile");
export default {
  components: { upload },
  data() {
    return {
      filesList: [],
      imgsList: [],
      ruleForm: {
        businessId: '',
        status: 4,
        license: '',
        constructStartTime: '',
        constructEndTime: '',
        date: []
      },
    };
  },
  created() {
    if (this.$route.query.id) this.getEditData();
  },
  methods: {
    async getEditData() {
      const res = await getRoadInfo(this.$route.query.id);
      const ig = res.data.licenseList || [], ls = [];
      for (let i = 0; i < ig.length; i++) {
        let obj = {
          response: {
            data: {}
          }
        }, row = {};
        obj.name = ig[i].fileName;
        obj.fileName = ig[i].fileName;
        obj.id = ig[i].id;
        obj.fileUrl = ig[i].fileUrl;
        obj.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;

        obj.response.data.name = ig[i].fileName;
        obj.response.data.fileName = ig[i].fileName;
        obj.response.data.id = ig[i].id;
        obj.response.data.fileUrl = ig[i].fileUrl;
        obj.response.data.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;

        row.name = ig[i].fileName;
        row.attachId = ig[i].id;
        ls.push(obj);
        this.imgsList.push(row);
      };
      this.filesList = ls;
    },
    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
      };
      this.imgsList.push(obj);
    },
    _returnResDel(items) {
      const obj = {
        name: items.fileName,
        attachId: items.id,
      };
      const ls = this.imgsList;
      for (let i = 0; i < ls.length; i++) {
        if (ls[i].attachId == obj.attachId) {
          this.imgsList.splice(i, 1);
          break;
        }
      }
    },
    async submitForm() {


      if (this.imgsList.length <= 0) {
        this.$message.warning('行政许可决定书不能为空！')
        return
      }

      if (this.ruleForm.date.length <= 0) {
        this.$message.warning('施工日期不能为空！')
        return
      }

      this.ruleForm.businessId = this.$route.query.id
      this.ruleForm.license = this.imgsList.map(e => e.attachId).join(',')
      this.ruleForm.constructStartTime =  moment( this.ruleForm.date[0]).format("YYYY-MM-DD")
      this.ruleForm.constructEndTime =  moment( this.ruleForm.date[1]).format("YYYY-MM-DD")
      // console.log( this.ruleForm);
      const res = await materialSubmit(this.ruleForm)
      if (res.code == 200) {
        this.$message.success('提交成功！')
        this.$router.go(-1)
      }
    },
    goBack() {
      this.$router.go(-1);
    },
  },
};
</script>

<style lang="scss" scoped>
.com_details {
  background-color: #fff;

  .title {
    width: 105px;
    height: 32px;
    line-height: 32px;
    background: #FDEAE3;
    border-radius: 4px;
    text-align: center;
    margin-bottom: 15px;
    border-bottom-right-radius: 999px;
    position: relative;

    &::before {
      display: block;
      content: '';
      width: 3px;
      height: 40%;
      background-color: #FF7800;
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
    }

  }

}

.btn {
  margin-top: 40px;
  text-align: center;
}
</style>