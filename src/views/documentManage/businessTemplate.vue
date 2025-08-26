<!-- 法律法规 -->
<template>
    <div class="app-container">
        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-form-item label="模板标题" prop="fileName">
                    <el-input v-model="formInline.fileName" placeholder="请输入" clearable />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getData">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="dialogVisible = true"
                        v-hasPermi="['documentManage:add']">新增</el-button>
                </el-form-item>
            </el-form>
        </div>
        <!-- 表格数据 -->
        <div>
            <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="760" @page-change="handlePageChange"
                :loading="table.loading" :columns="columns" :data="table.datas" :pager-config="table.page">
                <!-- <template #attchType="{ row }">
            <span>{{ typeList.filter(e => e.dictValue == row.attchType).length > 0 ? typeList.filter(e => e.dictValue ==
              row.attchType)[0].dictLabel : '' }}</span>
          </template> -->
                <template #option="{ row }">
                    <el-button type="primary" @click="handleDel(row.id)" v-hasPermi="['documentManage:del']">删除</el-button>
                    <el-button type="primary" @click="handleDownLoad(row)">
                        下载
                    </el-button>
                    <el-button v-if="['docx', 'doc', 'pdf', 'xlsx'].includes(row.fileUrl && row.fileUrl.split('.')[1])"
                        type="primary" @click="handlePreview(row)">
                        查看
                    </el-button>
                </template>
            </vxe-grid>
        </div>
        <el-dialog title="新增" :visible.sync="dialogVisible" :close-on-click-modal="false" width="30%">
            <div>
                <el-form :model="form" ref="form" label-width="100px" :rules="rules" class="demo-ruleForm">
                    <el-form-item label="分类" prop="model">
                        <el-select @change="changeMode" v-model="form.model" placeholder="请选择">
                            <el-option v-for="item in typeList" :key="item.dictValue" :label="item.dictLabel"
                                 :value="item.dictValue">
                            </el-option>
                        </el-select>
                    </el-form-item>

                    <!-- <el-form-item label="归属" prop="model" v-if="form.attchType == '2'">
                        <el-select v-model="form.model" placeholder="请选择">
                            <el-option v-for="item in modelList" :key="item.value" :label="item.label" :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item> -->
                    <!-- <el-form-item label="模块名" prop="modelName">
              <el-select v-model="form.modelName" placeholder="请选择">
                <el-option v-for="item in attchModelNameList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item> -->
                    <el-form-item label="文件" prop="files">
                        <upload-file keyId="files" :filesList="form.files" @returnRes="_returnRes"
                            @returnResDel="_returnResDel">
                        </upload-file>
                    </el-form-item>
                </el-form>
            </div>
            <span slot="footer" class="dialog-footer">
                <el-button @click="resetForm('form')">取 消</el-button>
                <el-button type="primary" @click="submitForm('form')">确 定</el-button>
            </span>
        </el-dialog>
        <el-dialog title="预览文件" :visible.sync="perviewFile" width="80vw">
            <div>
                <vue-office-docx v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl"
                    style="height: 80vh;" />
                <vue-office-excel v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 80vh;" />
                <vue-office-pdf v-if="fileUrl.split('.')[1] == 'pdf'" style="height: 80vh;" :src="fileUrl" />
            </div>
        </el-dialog>
    </div>
</template>
  
<script>
import { getStandardizationList, removeStandardization, addStandardization, downLoadDocument } from '@/api/documentManage/index.js'
import { getDictList } from '@/api/common.js'
import uploadFile from "@/components/upload/uploadFile";
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import VueOfficePdf from '@vue-office/pdf'
export default {
    components: { uploadFile, VueOfficeDocx, VueOfficeExcel, VueOfficePdf },
    data() {
        return {
            perviewFile: false,
            fileUrl: '',
            form: {
                attchType: '',
                modelName: '',
                files: [],
                model: ''
            },
            rules: {
                attchType: [
                    { required: true, message: '请选择', trigger: 'change' }
                ],
                model: [
                    { required: true, message: '请选择', trigger: 'change' }
                ],
                // modelName: [
                //   { required: true, message: '请选择', trigger: 'change' }
                // ],
                files: [
                    { type: 'array', required: true, message: '请选择', trigger: 'change' }
                ]
            },
            dialogVisible: false,
            formInline: {
                modelName: 'bzwd',
                fileName: ''
            },
            modelList: [
                {
                    label: '路网巡查',
                    value: 'lwxc'
                },
                {
                    label: '清障救援',
                    value: 'qzjy'
                },
            ],
            typeList: [],
            attchModelNameList: [],
            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: 'right',
                    pageSizes: [10, 20, 50],
                    layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
                        'Total'],
                    perfect: true
                },
                datas: []
            },
            columns: [
                {
                    title: "模板标题",
                    field: "fileName",
                    align: "center"
                },
                // {
                //     title: "分类",
                //     field: "attchTypeName",
                //     align: "center",
                // },
                {
                    title: "分类",
                    field: "modelName",
                    align: "center",
                },
                {
                    title: "创建时间",
                    field: "createTime",
                    align: "center"
                },
                {
                    title: "操作",
                    slots: { default: 'option' },
                    align: "center"
                }
            ],

            modelNameList: ['lwxc', 'qzjy', 'lcpbc', 'slsg'],
        }
    },
    watch: {
        'form.files': {
            handler(news) {
                if (news.length > 0) {
                    this.$refs.form.validateField('files');
                }
            },
            deep: true
        }
    },
    mounted() {
        this.getData()
        this.getTypeList()
    },
    methods: {
        handlePreview(data) {
            this.fileUrl = process.env.VUE_APP_BASE_API + data.fileUrl
            this.perviewFile = true
        },
        changeMode(v) {
            this.typeList.map(t => {
                if (t.dictValue == v) {
                    this.form.modelName = t.dictLabel

                }
            })
        },

        submitForm(formName) {
            this.$refs[formName].validate(async (valid) => {
                if (valid) {
                    const param = {
                        relationId: this.form.files[0].id,
                        fileName: this.form.files[0].fileName,
                        fileUrl: this.form.files[0].fileUrl,
                        attchType: 3,
                        model: this.form.model,
                        modelName: this.form.modelName,
                    }
                    await addStandardization(param)
                    this.$message.success('上传成功')
                    this.dialogVisible = false
                    this.$refs[formName].resetFields()
                    this.getData()
                } else {
                    return false;
                }
            });
        },


        resetForm(formName) {
            this.dialogVisible = false
            this.$refs[formName].resetFields();
        },

        _returnRes(row) {
            const obj = {
                fileName: row.fileName,
                fileUrl: row.fileUrl,
                id: row.id,
                name: row.fileName,
                status: 'success',
                uid: row.uid,
                url: process.env.VUE_APP_BASE_API + row.fileUrl,
                response: {
                    data: {
                        fileUrl: row.fileUrl,
                        id: row.id,
                        name: row.fileName,
                        status: 'success',
                        uid: row.uid,
                        url: process.env.VUE_APP_BASE_API + row.fileUrl,
                    }
                }
            }
            this.form.files.push(obj)
        },
        _returnResDel(items) {
            const ls = this.form.files;
            for (let i = 0; i < ls.length; i++) {
                if (ls[i].id == items.id) {
                    this.form.files.splice(i, 1);
                    break;
                }
            }
        },


        handleDel(id) {
            this.$confirm('此操作将永久删除该文件, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(async () => {
                await removeStandardization(id)
                this.$message({
                    type: 'success',
                    message: '删除成功!'
                });
                this.getData()
            }).catch(() => {
                // this.$message({
                //   type: 'info',
                //   message: '已取消删除'
                // });
            });
        },

        handleDownLoad(data) {

            this.$confirm('是否下载文件?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(async () => {
                // await downLoadDocument({ id })
                // console.log(data);
                await this.downloadGet(`/roadProducts/attach/download/${data.relationId}`, data.fileName)

            }).catch(() => {
                // this.$message({
                //   type: 'info',
                //   message: '已取消删除'
                // });
            });
        },

        async getTypeList() {

            const res = await getDictList({ dictType: 'attch_model_name' })

            this.typeList = res.rows.filter(t => this.modelNameList.indexOf(t.dictValue) != -1)
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage
            this.table.page.pageSize = pageSize
            this.getData()
        },


        async getData() {
            this.table.loading = true
            // const param = { ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize }
            const param = { ...this.formInline, pageSize: 100,attchType:3 }
            const res = await getStandardizationList(param)
            // this.table.datas = res.rows.filter(t => this.modelNameList.indexOf(t.model) != -1 && !t.attchType)
            this.table.datas = res.rows
            this.table.page.total = this.table.datas.length
            // console.log(this.table.datas);
            // console.log(this.table.page.total);
            this.table.loading = false
        }
    }
}
</script>
  
  
<style scoped lang="scss">
.app-container {
    height: 91vh;
    box-sizing: border-box;
}

::v-deep.uploadStyle {
    width: 100%;

    .el-upload-list__item-name {
        white-space: wrap;
    }
}
</style>