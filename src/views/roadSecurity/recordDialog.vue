<template>

  <!-- 补录附件弹窗 -->
  <el-dialog title="补录附件" :visible.sync="show" width="30%" :before-close="cancelRecord">
    <el-form :model="mendDataObj">
      <el-row>
        <el-col :span="24">
          <el-form-item label="补录证明材料" prop="name">
            <uploadfile :attachName="'mend'" :objParams="{ replaceBtn: true, newStyleClass: true }" :atmLimit="999"
              :filesList="mendDataObj.mendDataAttachList" @returnRes="_returnOverRes" @returnResDel="_returnOverResDel">
              <div class="attach_btn">
                上传附件
              </div>
            </uploadfile>
          </el-form-item>
        </el-col>

      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <!-- <el-button type="danger" v-if="isAdmin" @click="deleteOver">删除</el-button> -->
      <el-button @click="cancelRecord">取 消</el-button>
      <el-button type="primary" @click="confirmRecord">确 定</el-button>
    </span>
  </el-dialog>
</template>
<script>
const uploadfile = () => import("@/components/upload/uploadFile");
import {
  mendDataUpload,
} from "@/api/roadSecurity/index.js";
export default {
  components: {uploadfile},
  data() {
    const that = this
    return {
      mendDataObj: {
        id: null,
        mendDataAttachIds: null,
        mendDataAttachList: []
      },//补录材料数据对象
    }
  },
  props: {
    show: {
      type: Boolean,
      default: false
    },
    mendData: {
      type: Object,
    }
  },
  watch: {
    mendData: {
      handler(n, o) {
        this.mendDataObj.id = n.id
        this.mendDataObj.mendDataAttachIds = n.mendDataAttachIds
        this.mendDataObj.mendDataAttachList = n.mendDataAttachList
      },
      deep:true
    }
  },
  methods: {
    // 补录材料确定
    async confirmRecord() {
      if (this.mendDataObj.mendDataAttachList && this.mendDataObj.mendDataAttachList.length > 0) {
        let arr = this.mendDataObj.mendDataAttachList.map(i => i.attachId)
        this.mendDataObj.mendDataAttachIds = arr.join(',')
      }
      await mendDataUpload({ id: this.mendDataObj.id, mendDataAttachIds: this.mendDataObj.mendDataAttachIds }).then(res => {
        this.$message.success("填报成功")
        this.$emit('updateData', false);
      }).catch((reason) => {
        this.$message.console.error("填报失败");
        this.$emit('updateData', false);
      })
    },
    cancelRecord(){
      this.$emit('updateData', false);
    },
    // 附件上传
    _returnOverRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
      };
      this.mendDataObj.mendDataAttachList.push(obj)
    },
    // 附件删除
    _returnOverResDel(items) {
      const obj = {
        name: items.name,
        attachId: items.attachId
      };
      this.mendDataObj.mendDataAttachList = this.mendDataObj.mendDataAttachList.filter(t => t.attachId != obj.attachId)
    }
  }
}


</script>
<style></style>