  <!-- 路产类型 -->
<template>
  <div class="propertyTypeList">
    <!-- 表格数据 -->
    <el-row :gutter="10" class="mb8">
      <!-- <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          >新增</el-button
        >
      </el-col> -->
      <el-col :span="1.5">
        <el-button
          type="info"
          plain
          icon="el-icon-sort"
          size="mini"
          @click="toggleExpandAll"
          >展开/折叠</el-button
        >
      </el-col>
    </el-row>

    <el-table
      v-if="refreshTable"
      :data="deptList"
      row-key="id"
      :default-expand-all="isExpandAll"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
    >
      <el-table-column
        prop="label"
        label="台账类型"
        width="260"
      ></el-table-column>
      <el-table-column prop="id" label="分类编码" width="200"></el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            size="small"
            type="primary"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="success"
            icon="el-icon-plus"
            @click="handleAdd(scope.row)"
            >新增</el-button
          >
          <el-button
            v-if="scope.row.id != 100"
            size="small"
            type="warning"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <!--  -->
    <!-- 添加或修改部门对话框 -->
    <el-dialog
      :close-on-press-escape="false"
      :close-on-click-modal="false"
      :title="title"
      :visible.sync="open"
      width="600px"
      append-to-body
    >
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="类型名称" prop="roadTypeName">
          <el-input v-model="form.roadTypeName"></el-input>
        </el-form-item>
        <el-form-item label="计量单位" prop="measureDesc">
          <el-input v-model="form.measureDesc"></el-input>
        </el-form-item>
        <el-form-item label="显示顺序" prop="orderNum">
          <el-input v-model.number="form.orderNum"></el-input>
        </el-form-item>
        <el-form-item label="树形层级" prop="level">
          <el-input v-model.number="form.level"></el-input>
        </el-form-item>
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
  reqRoadTypeTreeList,
  reqRoadTypeTreeAdd,
  reqRoadTypeTreeDel,
  reqRoadTypeTreeInfo,
  reqRoadTypeTreeEdit,
} from "@/api/propertyInfo";
export default {
  name: "propertyTypeList",
  data() {
    return {
      refreshTable: true,
      isExpandAll: true,
      open: false,
      title: "新增",
      deptList: [],
      form: {
        parentId: "",
        roadTypeName: "",
        measureDesc: "",
        orderNum: "",
        level: "",
      },
      rules: {
        parentId: [
          { required: true, message: "台账类型不能为空", trigger: "blur" },
        ],
        roadTypeName: [
          { required: true, message: "类型名称不能为空", trigger: "blur" },
        ],
        level: [
          { required: true, message: "树形层级不能为空", trigger: "blur" },
          { type: "number", message: "数字值" },
        ],
      },
    };
  },

  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.loading = true;
      reqRoadTypeTreeList({}).then((res) => {
        console.log(res);
        this.deptList = res.data;
      });
    },
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.title == "新增") {
            reqRoadTypeTreeAdd(this.form).then((response) => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          } else {
            reqRoadTypeTreeEdit(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        parentId: undefined,
        roadTypeName: undefined,
        measureDesc: undefined,
        orderNum: undefined,
        level: undefined,
      };
      this.resetForm("form");
    },
    async handleUpdate(row) {
      let res = await reqRoadTypeTreeInfo(row.id);
      const form = {
        id: res.data.id,
        roadTypeName: res.data.roadTypeName,
        measureDesc: res.data.measureDesc,
        orderNum: res.data.orderNum,
        level: Number(res.data.level),
        
      };
      this.form = form;
      this.title = "编辑";
      this.open = true;
    },
    async handleAdd(row) {
      this.reset();
      this.title = "新增";
      this.open = true;
      this.form.parentId = row.id;
    },
    handleDelete(row) {
      const that =this
      this.$modal
        .confirm('是否确认删除名称为"' + row.label + '"的数据项？')
        .then(
          function () {
            if(row.children){
              that.$alert('当前类型下有路产信息数据，请先去删除路产信息数据！', '系统提示', {
                confirmButtonText: '确定',
                callback: action => {}
              });
            }else{
          reqRoadTypeTreeDel(row.id).then(res =>{
            that.getList();
            that.$modal.msgSuccess("删除成功");
          }
        )
        .catch(() => {});
            }
        })
    },
    /** 展开/折叠操作 */
    toggleExpandAll() {
      this.refreshTable = false;
      this.isExpandAll = !this.isExpandAll;
      this.$nextTick(() => {
        this.refreshTable = true;
      });
    },
  },
};
</script>

<style rel="stylesheet/scss" lang="scss">
.propertyTypeList {
  padding: 20px;
}
</style>
