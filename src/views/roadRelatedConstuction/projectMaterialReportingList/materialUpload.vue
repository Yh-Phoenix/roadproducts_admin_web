<!-- 材料上传详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="160px"
        class="demo-ruleForm"
      >
        <div class="header">
          <div>
            <p>!</p>
            注意：全部材料必须上传，费用全部必填，否则审批可能不通过。
          </div>
        </div>
        <div class="base">
          <div class="title">材料上传</div>
          <el-row>
            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>1</p>
                  征求意见函
                </div>
                <!--        <el-form-item label="涉路施工初步审核表" prop="name">-->
                <upload
                  :keyId="fileKey[0]"
                  :filesList="fileKey.doc[fileKey[0]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>

              <div class="bg-div bg">
                <div>
                  <p>2</p>
                  立项依据
                </div>
                <!--        <el-form-item label="施工方案" prop="name">-->
                <upload
                  :keyId="fileKey[1]"
                  :filesList="fileKey.doc[fileKey[1]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>
            </div>

            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>3</p>
                  申请人身份证明
                </div>
                <!--        <el-form-item label="应急预案" prop="name">-->
                <upload
                  :keyId="fileKey[2]"
                  :filesList="fileKey.doc[fileKey[2]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>
              <div class="bg-div bg">
                <div>
                  <p>4</p>
                  安全承诺书
                </div>
                <!--        <el-form-item label="安评报告" prop="name">-->
                <upload
                  :keyId="fileKey[3]"
                  :filesList="fileKey.doc[fileKey[3]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>
            </div>
            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>5</p>
                  初步审核表
                </div>
                <!--        <el-form-item label="赔补偿协议" prop="name">-->
                <upload
                  :keyId="fileKey[4]"
                  :filesList="fileKey.doc[fileKey[4]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </div>
              <!--        </el-form-item>-->
              <div class="bg-div bg">
                <div>
                  <p>6</p>
                  涉路施工路产赔（补）偿协议
                </div>
                <!--        <el-form-item label="专家咨询意见" prop="name">-->
                <upload
                  :keyId="fileKey[5]"
                  :filesList="fileKey.doc[fileKey[5]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>
            </div>
          </el-row>

          <el-row>
            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>7</p>
                  专家意见
                </div>
                <!--        <el-form-item label="涉路施工初步审核表" prop="name">-->
                <upload
                  :keyId="fileKey[6]"
                  :filesList="fileKey.doc[fileKey[6]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>

              <div class="bg-div bg">
                <div>
                  <p>8</p>
                  施工图设计
                </div>
                <!--        <el-form-item label="施工方案" prop="name">-->
                <upload
                  :keyId="fileKey[7]"
                  :filesList="fileKey.doc[fileKey[7]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>
            </div>

            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>9</p>
                  施工方案
                </div>
                <!--        <el-form-item label="应急预案" prop="name">-->
                <upload
                  :keyId="fileKey[8]"
                  :filesList="fileKey.doc[fileKey[8]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>

              <div class="bg-div bg">
                <div>
                  <p>10</p>
                  设计方案
                </div>
                <upload
                  :keyId="fileKey[9]"
                  :filesList="fileKey.doc[fileKey[9]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </div>
            </div>

            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>11</p>
                  应急预案
                </div>
                <!--        <el-form-item label="安评报告" prop="name">-->
                <upload
                  :keyId="fileKey[10]"
                  :filesList="fileKey.doc[fileKey[10]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
                <!--        </el-form-item>-->
              </div>

              <div class="bg-div bg">
                <div>
                  <p>12</p>
                  安全技术评价报告
                </div>
                <!--        <el-form-item label="赔补偿协议" prop="name">-->
                <upload
                  :keyId="fileKey[11]"
                  :filesList="fileKey.doc[fileKey[11]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </div>
              <!--        </el-form-item>-->
            </div>

            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>13</p>
                  涉路施工许可事项申请表
                </div>
                <upload
                  :keyId="fileKey[12]"
                  :filesList="fileKey.doc[fileKey[12]]"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </div>

              <div class="bg-div bg"></div>
            </div>

            <!-- <div class="line-container" style="width: 50.5%;">
              <div class="bg-div bg">
                <div>
                  <p>13</p>其他材料，最后许可证书
                </div>
                <upload :keyId="fileKey[12]" :filesList="fileKey.doc[fileKey[12]]" @returnRes="_returnRes"
                  @returnResDel="_returnResDel" />
              </div>
            </div> -->
          </el-row>
        </div>

        <div class="money">
          <div class="title">费用明细(万元)</div>
          <div class="money-container">
            <div class="line">
              <el-form-item label="涉路施工协调服务费" prop="servicesAmount">
                <el-input v-model="ruleForm.servicesAmount"></el-input>
              </el-form-item>
              <el-form-item label="路产补偿费" prop="compAmount">
                <el-input v-model="ruleForm.compAmount"></el-input>
              </el-form-item>
            </div>
            <div class="line">
              <el-form-item label="公路资源占用补偿费" prop="occupyCompAmount">
                <el-input v-model="ruleForm.occupyCompAmount"></el-input>
              </el-form-item>
              <el-form-item label="通行费损失补偿" prop="lossCompAmount">
                <el-input v-model="ruleForm.lossCompAmount"></el-input>
              </el-form-item>
            </div>
          </div>
        </div>

        <div class="doc">
          <div class="title">其他附属文件上传</div>

          <div class="doc-container">
            <el-form-item label="附属文件上传" prop="name">
              <upload
                :atmLimit="999"
                :filesList="ruleForm.attachList"
                @returnRes="_returnRes"
                @returnResDel="_returnResDel"
              />
            </el-form-item>
          </div>
        </div>
        <div class="btn">
          <el-button @click="goBack('ruleForm')">返回</el-button>
          <el-button type="primary" @click="submitForm('ruleForm', 0)"
            >保存</el-button
          >
          <el-button type="primary" @click="submitForm('ruleForm', 3)"
            >提交审核</el-button
          >
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {
  materialSubmit,
  getRoadInfo,
} from "@/api/roadRelatedConstuction/index.js";
const upload = () => import("@/components/upload/uploadFile");
export default {
  components: { upload },
  data() {
    return {
      fileKey: {
        0: "yjh",
        1: "yj",
        2: "sfz",
        3: "cls",
        4: "shb",
        5: "pbcxy",
        6: "zxyj",
        7: "sgtsj",
        8: "sgfa",
        9: "sjfa",
        10: "yjya",
        11: "apbg",
        12: "xksx",
        // 12: 'qt',
        doc: {
          yjh: [],
          yj: [],
          sfz: [],
          cls: [],
          shb: [],
          pbcxy: [],
          zxyj: [],
          sgtsj: [],
          sgfa: [],
          sjfa: [],
          yjya: [],
          apbg: [],
          xksx: [],
          // qt: [],
        },
      },
      ruleForm: {
        servicesAmount: "",
        compAmount: "",
        occupyCompAmount: "",
        lossCompAmount: "",
        businessId: this.$route.query.id,
        status: "",
        doc: {
          yjh: [],
          yj: [],
          sfz: [],
          cls: [],
          shb: [],
          pbcxy: [],
          zxyj: [],
          sgtsj: [],
          sgfa: [],
          sjfa: [],
          yjya: [],
          apbg: [],
          xksx: [],
          // qt: [],
        },
        attachList: [],
      },
      rules: {
        servicesAmount: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        compAmount: [{ required: true, message: "请输入", trigger: "blur" }],
        occupyCompAmount: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        lossCompAmount: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
      },
    };
  },
  mounted() {
    if (this.$route.query.id) this.getEditData();
  },
  methods: {
    async getEditData() {
      const res = await getRoadInfo(this.$route.query.id);
      this.ruleForm.compAmount = res.data.compAmount;
      this.ruleForm.lossCompAmount = res.data.lossCompAmount;
      this.ruleForm.occupyCompAmount = res.data.occupyCompAmount;
      this.ruleForm.servicesAmount = res.data.servicesAmount;
      if (res.data?.attachList?.length > 0) {
        res.data.attachList.map((t) => {
          const obj = {
            attachId: t.id,
            name: t.fileName,
          };

          this.ruleForm.attachList.push(obj);
        });
      }
      const doc = res.data.doc;
      for (let key in doc) {
        if (doc[key].length >= 1) this.setFiles(doc[key], key);
      }
    },
    setFiles(ig, key) {
      let ls = [];
      for (let i = 0; i < ig.length; i++) {
        let obj = {
            response: {
              data: {},
            },
          },
          row = {};
        obj.name = ig[i].fileName;
        obj.fileName = ig[i].fileName;
        obj.id = ig[i].id;
        obj.fileUrl = ig[i].fileUrl;
        obj.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;

        obj.response.data.fileUrl = ig[i].fileUrl;
        obj.response.data.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;
        obj.response.data.name = ig[i].fileName;
        obj.response.data.fileName = ig[i].fileName;
        obj.response.data.id = ig[i].id;

        row.name = ig[i].fileName;
        row.attachId = ig[i].id;
        this.ruleForm.doc[key].push(row);
        ls.push(obj);
      }
      this.fileKey.doc[key] = ls;
    },
    submitForm(formName, type) {
      // console.log(this.ruleForm.doc);
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          this.ruleForm.status = type;

          // console.log(this.ruleForm);
          const res = await materialSubmit(this.ruleForm);
          if (res.code == 200) {
            this.$message.success("提交成功！");
            this.$router.go(-1);
          }
        } else {
          return false;
        }
      });
    },
    goBack(formName) {
      this.$refs[formName].resetFields();
      this.$router.go(-1);
    },
    _returnRes(row, key) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
      };
      if (!key) {
        this.ruleForm.attachList.push(obj);
        return;
      }
      // console.log(key);
      // console.log(obj);
      // console.log(this.ruleForm.doc[key]);
      const list = this.ruleForm.doc[key].concat([obj]);
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, key, list);
      });
    },
    _returnResDel(items, key) {
      const obj = {
        name: items.fileName,
        attachId: items.id,
      };
      if (!key) {
        this.ruleForm.attachList.filter((t) => (t.attachId = obj.attachId));
        // const ls = this.ruleForm.attachList;
        // for (let i = 0; i < ls.length; i++) {
        //   if (ls[i].attachId == obj.attachId) {
        //     this.ruleForm.attachList.splice(i, 1);
        //     break;
        //   }
        // }
        return;
      }
      const ls = this.ruleForm.doc[key];
      for (let i = 0; i < ls.length; i++) {
        if (ls[i].attachId == obj.attachId) {
          this.ruleForm.doc[key].splice(i, 1);
          break;
        }
      }
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .upload-demo {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .el-upload-list {
    display: flex;
    align-items: center;
    li {
      margin-top: 0;
    }
  }
}

.header {
  height: 49px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 20px;

  div {
    display: flex;
    margin-left: 16px;
    font-size: 14px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    color: #666666;

    p {
      margin: 0;
      width: 22px;
      height: 22px;
      background: #ffae00;
      color: #fefeff;
      border-radius: 50%;
      line-height: 22px;
      text-align: center;
      font-size: 12px;
      font-family: Arial;
      font-weight: 400;
      margin-right: 6px;
    }
  }
}

.base {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.bg-div {
  margin-left: 18px;
  margin-bottom: 12px;
  //width: 803px;
  height: 62px;
  background: #f8f8f9;
  display: flex;
  flex: 1;
  justify-content: flex-start;
  align-items: center;

  div {
    display: flex;
    text-align: center;
    //justify-content: center;
    align-items: center;
    width: 300px;

    p {
      margin: 0;
      width: 22px;
      height: 22px;
      background: #bcd8fe;
      border-radius: 50%;
      font-size: 12px;
      font-family: Arial;
      font-weight: 400;
      color: #0084ff;
      line-height: 22px;
      margin: 0 11px 0 20px;
    }
  }
}

.bg {
  margin-right: 16px;
}

.line-container {
  display: flex;
}

.money {
  margin-top: 21px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  .money-container {
    padding-left: 47px;

    .line {
      display: flex;
      justify-content: flex-start;
      align-items: center;
    }

    .line2 {
      margin-left: 100px;
    }
  }
}

.doc {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-top: 22px;

  .doc-container {
    padding: 15px;
  }
}

.title {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  min-width: 108px;
  max-width: 150px;
  height: 32px;
  background: #fdeae3;
  border-radius: 4px;
  border-bottom-right-radius: 30px;
  text-align: center;
  line-height: 32px;
  padding-right: 20px;
  position: relative;

  &::before {
    display: block;
    content: "";
    width: 3px;
    height: 14px;
    background: #ff7800;
    border-radius: 1px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }
}

.btn {
  margin-top: 40px;
  text-align: center;
}
</style>
