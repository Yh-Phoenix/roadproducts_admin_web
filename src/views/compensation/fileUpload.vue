<!-- 赔补偿文件上传 -->
<template>
  <div
    class="app-container"
    v-loading="loading"
    element-loading-text="加载中"
    element-loading-spinner="el-icon-loading"
    element-loading-background="#ffffff"
  >
    <div class="com_details">
      <el-form
        :model="ruleForm"
        :rules="rules"
        :label-width="labelWidth"
        ref="ruleForm"
        class="demo-ruleForm"
      >
        <div class="header" v-if="isShow">
          <div>
            <p>!</p>
            注意：全部文书材料必须上传，否则审批可能不通过。
          </div>
        </div>
        <div class="base" v-if="isShow">
          <div class="title">
            基础数据
            <!--          <el-popover placement="right" width="400" trigger="click">-->
            <!--            <div>-->
            <!--              <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark" style="width: 100%"-->
            <!--                        @selection-change="handleSelectionChange"-->
            <!--              >-->
            <!--                <el-table-column type="selection" width="55"></el-table-column>-->
            <!--                <el-table-column prop="name" label="名称" align="center">-->
            <!--                </el-table-column>-->
            <!--              </el-table>-->
            <!--              <el-row style="text-align: center; margin-top: 20px">-->
            <!--                <el-button type="primary">下载</el-button>-->
            <!--              </el-row>-->
            <!--            </div>-->
            <!--            <el-button style="margin-left: 500px" type="primary" icon="el-icon-plus" slot="reference">模板批量下载-->
            <!--            </el-button>-->
            <!--          </el-popover>-->
          </div>
          <!--        <el-divider></el-divider>-->
          <el-form-item
            label="处理人"
            prop="handler"
            style="padding-left: 20px"
          >
            <el-input
              class="w_w"
              v-model="ruleForm.handlerDesc"
              disabled
            ></el-input>
            <!-- <el-select class="w_w" v-model="ruleForm.handler" disabled placeholder="请选择">
              <el-option v-for="(item, index) in handlerList" :key="index" :label="item.nickName"
                :value="item.userId"></el-option>
            </el-select> -->
          </el-form-item>
          <el-button
            style="position: absolute; top: 52px; left: 800px"
            type="primary"
            @click="allDocDownLoad"
            >整体导出已填报文书</el-button
          >
        </div>

        <!--对话框-->
        <el-dialog
          :title="title"
          :visible.sync="dialogVisible"
          width="70%"
          :close-on-click-modal="false"
        >
          <div style="width: 90%; margin: 0 auto">
            <!--      公路赔偿事件审批表      -->
            <div v-show="editNum == 0">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="事件编号" prop="sjspb.caseSource">
                    <el-input
                      style="width: 180px"
                      class="w_w"
                      v-model="ruleForm.sjspb.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="事件来源" prop="sjspb.caseSource">
                    <el-input
                      class="w_w"
                      style="width: 180px"
                      v-model="ruleForm.sjspb.caseSource"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="案由" prop="companyDesc">
                    <el-input
                      class="w_w"
                      style="width: 180px"
                      v-model="ruleForm.sjspb.caseDesc"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="受案时间" prop="sjspb.saTime">
                    <el-date-picker
                      style="width: 180px"
                      v-model="ruleForm.sjspb.saDate"
                      type="date"
                      value-format="yyyy年MM月dd"
                      placeholder="选择日期"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(6)"
                  icon="el-icon-plus"
                  size="mini"
                  >增加</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.sjspb.inners"
                :key="'sjspbinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(6, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除</el-button
                  >
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人姓名" prop="companyDesc">
                      <el-input
                        class="w_w"
                        style="width: 180px"
                        v-model="item.dsr.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人性别" prop="orgDesc">
                      <el-select
                        class="w_w"
                        v-model="item.dsr.gender"
                        placeholder="请选择"
                        style="width: 180px"
                      >
                        <el-option
                          v-for="(item, index) in genderList"
                          :key="index"
                          :label="item.label"
                          :value="item.label"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人年龄" prop="reporter">
                      <el-input
                        class="w_w"
                        style="width: 180px"
                        v-model="item.dsr.age"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人身份证号" prop="businessId">
                      <el-input
                        class="w_w"
                        style="width: 180px"
                        v-model="item.dsr.idNumber"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人地址" prop="businessId">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.address"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人电话" prop="businessId">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.phone"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <div class="second-title">
                  <p></p>
                  法人或其他组织
                </div>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="名称">
                      <el-input
                        class="w_w"
                        v-model="item.frmc"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="法定代表人">
                      <el-input
                        class="w_w"
                        v-model="item.fddbr"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="地址">
                      <el-input
                        class="w_w"
                        v-model="item.dz"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="联系电话">
                      <el-input
                        class="w_w"
                        v-model="item.lxdh"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="事件基本情况">
                      <el-input
                        class="w_w"
                        v-model="item.record"
                        type="textarea"
                        :rows="8"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
            <!--       公路赔偿事件现场勘察报告-->
            <div v-show="editNum == 1">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="事件" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kybg.caseDesc"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="初次或补充勘查" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kybg.count"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="事发地点" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kybg.faAddress"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="事发时间" prop="kybg.faTime">
                    <el-date-picker
                      v-model="ruleForm.kybg.faTime"
                      type="datetime"
                      value-format="yyyy年MM月dd日HH时mm分"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间"
                      align="right"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="报案单位" prop="kybg.baUnitList">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kybg.baUnit"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="报案人" prop="kybg.baPerson">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kybg.baPerson"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="报案时间" prop="kybg.baTime">
                    <el-date-picker
                      v-model="ruleForm.kybg.baTime"
                      type="datetime"
                      value-format="yyyy年MM月dd日HH时mm分"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间"
                      align="right"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="到达现场时间" prop="kybg.ddTime">
                    <el-date-picker
                      v-model="ruleForm.kybg.ddTime"
                      type="datetime"
                      placeholder="选择日期时间"
                      align="right"
                      format="yyyy-MM-dd HH:mm"
                      value-format="yyyy年MM月dd日HH时mm分"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <div>
                <div>
                  <div class="second-title">
                    <p></p>
                    当事人
                  </div>
                  <el-row style="margin: 0 20px 20px 0; text-align: right">
                    <el-button
                      type="primary"
                      @click="addOne(9)"
                      icon="el-icon-plus"
                      size="mini"
                      >新增</el-button
                    >
                  </el-row>
                  <div
                    v-for="(item, index) in ruleForm.kybg.dsrList"
                    :key="'kybgdsrList' + index"
                    class="border-line"
                  >
                    <el-row style="margin: 0 20px 20px 0; text-align: right">
                      <el-button
                        v-if="index != 0"
                        @click.prevent="removeDomain(9, index)"
                        icon="el-icon-delete"
                        type="danger"
                        size="mini"
                        class="deleteBtn"
                        >删除
                      </el-button>
                    </el-row>
                    <el-row>
                      <el-col :span="8">
                        <el-form-item label="当事人姓名" prop="companyDesc">
                          <el-input
                            class="w_w"
                            v-model="item.name"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="当事人性别" prop="orgDesc">
                          <el-select
                            class="w_w"
                            v-model="item.gender"
                            placeholder="请选择"
                          >
                            <el-option
                              v-for="(item, index) in genderList"
                              :key="index"
                              :label="item.label"
                              :value="item.label"
                            ></el-option>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="当事人年龄" prop="reporter">
                          <el-input
                            class="w_w"
                            v-model="item.age"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row>
                      <el-col :span="8">
                        <el-form-item label="当事人地址" prop="reporter">
                          <el-input
                            class="w_w"
                            v-model="item.address"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="当事人车牌" prop="companyDesc">
                          <el-input
                            class="w_w"
                            v-model="item.carPlate"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="当事人车型" prop="orgDesc">
                          <el-input
                            class="w_w"
                            v-model="item.carModel"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row>
                      <el-col :span="12">
                        <el-form-item label="所在单位及职业">
                          <el-input
                            class="w_w"
                            v-model="item.occupation"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row style="margin: 0 20px 20px 0; text-align: right">
                      <el-button
                        type="primary"
                        @click="addOne(19, index)"
                        icon="el-icon-plus"
                        size="mini"
                        >新增损坏路产</el-button
                      >
                    </el-row>
                    <div
                      v-for="(item1, index1) in item.lossesInfoList"
                      :key="'lossesInfoList' + index1"
                    >
                      <el-row style="margin: 0 20px 20px 0; text-align: right">
                        <el-button
                          v-if="index1 != 0"
                          @click.prevent="removeDomain(19, index1, index)"
                          icon="el-icon-delete"
                          type="danger"
                          size="mini"
                          class="deleteBtn"
                        >
                          删除损坏路产
                        </el-button>
                      </el-row>
                      <el-row>
                        <el-col :span="8">
                          <el-form-item label="路产名称">
                            <el-select
                              v-model="item1.name"
                              placeholder="请选择路产名称"
                              @change="
                                (value) => {
                                  roadProChange(value, index, index1);
                                }
                              "
                            >
                              <el-option
                                v-for="(
                                  item2, index2
                                ) in ruleForm.lossesInfoList"
                                :label="item2.name"
                                :value="item2"
                                :key="index2"
                              ></el-option>
                            </el-select>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item label="单价">
                            <el-input
                              class="w_w"
                              v-model="item1.unitPrice"
                              placeholder="请输入"
                              @input="priceChange(index, index1)"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item label="数量">
                            <el-input
                              class="w_w"
                              v-model="item1.count"
                              placeholder="请输入"
                              @input="priceChange(index, index1)"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row>
                        <el-col :span="12">
                          <el-form-item label="小计">
                            <el-input
                              class="w_w"
                              v-model="item1.subtotal"
                              placeholder="请输入"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                      </el-row>
                    </div>
                  </div>
                  <div>
                    <div class="second-title">
                      <p></p>
                      保护现场人员
                    </div>
                    <el-row style="margin: 0 20px 20px 0; text-align: right">
                      <el-button
                        type="primary"
                        @click="addOne(1)"
                        icon="el-icon-plus"
                        size="mini"
                        >新增保护人员</el-button
                      >
                    </el-row>
                    <div
                      v-for="(item, index) in ruleForm.kybg.bhPersonList"
                      :key="'bhPersonList' + index"
                      class="border-line"
                    >
                      <el-row style="margin: 0 20px 20px 0; text-align: right">
                        <el-button
                          v-if="index != 0"
                          @click.prevent="removeDomain(1, index)"
                          icon="el-icon-delete"
                          type="danger"
                          size="mini"
                          class="deleteBtn"
                          >删除
                        </el-button>
                      </el-row>
                      <el-row>
                        <el-col :span="8">
                          <el-form-item label="姓名" prop="companyDesc">
                            <el-input
                              class="w_w"
                              v-model="item.name"
                              placeholder="请输入"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item label="地址" prop="businessId">
                            <el-input
                              class="w_w"
                              v-model="item.address"
                              placeholder="请输入"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                        <el-col :span="8">
                          <el-form-item label="职业" prop="businessId">
                            <el-input
                              class="w_w"
                              v-model="item.occupation"
                              placeholder="请输入"
                            ></el-input>
                          </el-form-item>
                        </el-col>
                      </el-row>
                    </div>
                  </div>
                  <!--                <el-row style="margin: 0 20px 20px 0; text-align: right">-->
                  <!--                  <el-button type="primary" @click="createRecord">生成勘验记录</el-button>-->
                  <!--                </el-row>-->
                </div>
                <div>
                  <div class="second-title">
                    <p></p>
                    现场勘验组成人员
                  </div>
                  <el-row style="margin: 0 20px 20px 0; text-align: right">
                    <el-button
                      type="primary"
                      @click="addOne(2)"
                      icon="el-icon-plus"
                      size="mini"
                      >新增勘验人员</el-button
                    >
                  </el-row>
                  <div
                    v-for="(item, index) in ruleForm.kybg.kyPersonList"
                    :key="'kyPersonList' + index"
                    class="border-line"
                  >
                    <el-row style="margin: 0 20px 20px 0; text-align: right">
                      <el-button
                        v-if="index != 0"
                        @click.prevent="removeDomain(2, index)"
                        icon="el-icon-delete"
                        type="danger"
                        size="mini"
                        class="deleteBtn"
                        >删除
                      </el-button>
                    </el-row>
                    <el-row>
                      <el-col :span="8">
                        <el-form-item label="姓名" prop="companyDesc">
                          <el-input
                            class="w_w"
                            v-model="item.name"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="职业" prop="businessId">
                          <el-input
                            class="w_w"
                            v-model="item.occupation"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="分工">
                          <el-input
                            class="w_w"
                            v-model="item.divideWork"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                  </div>

                  <el-row>
                    <el-col :span="8">
                      <el-form-item label="变动记录" prop="kybg.changeRecord">
                        <el-input
                          class="w_w"
                          v-model="ruleForm.kybg.changeRecord"
                          placeholder="请输入"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        label="现场勘验开始时间"
                        prop="kybg.kyStartTime"
                        class="change-label-calss"
                      >
                        <el-date-picker
                          v-model="ruleForm.kybg.kyStartTime"
                          type="datetime"
                          placeholder="选择日期时间"
                          format="yyyy-MM-dd HH:mm"
                          value-format="yyyy年MM月dd日HH时mm分"
                          align="right"
                        >
                        </el-date-picker>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        label="现场勘验结束时间"
                        prop="kybg.kyEndTime"
                        class="change-label-calss"
                      >
                        <el-date-picker
                          v-model="ruleForm.kybg.kyEndTime"
                          type="datetime"
                          value-format="yyyy年MM月dd日HH时mm分"
                          format="yyyy-MM-dd HH:mm"
                          placeholder="选择日期时间"
                          align="right"
                        >
                        </el-date-picker>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="勘验记录" prop="kybg.baPerson">
                        <el-input
                          class="w_w"
                          type="textarea"
                          v-model="ruleForm.kybg.record"
                          :rows="8"
                          placeholder="请输入"
                        ></el-input>
                        <el-button
                          style="margin-left: 12px"
                          type="primary"
                          icon="el-icon-plus"
                          size="mini"
                          @click="createRecord"
                          >生成勘验记录</el-button
                        >
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>
                <div>
                  <div class="second-title">
                    <p></p>
                    见证人
                  </div>
                  <el-row style="margin: 0 20px 20px 0; text-align: right">
                    <el-button
                      type="primary"
                      @click="addOne(3)"
                      icon="el-icon-plus"
                      size="mini"
                      >新增见证人</el-button
                    >
                  </el-row>
                  <div
                    v-for="(item, index) in ruleForm.kybg.jzPersonList"
                    :key="'jzPersonList' + index"
                    class="border-line"
                  >
                    <el-row style="margin: 0 20px 20px 0; text-align: right">
                      <el-button
                        v-if="index != 0"
                        @click.prevent="removeDomain(3, index)"
                        class="deleteBtn"
                        icon="el-icon-delete"
                        type="danger"
                        size="mini"
                        >删除
                      </el-button>
                    </el-row>
                    <el-row>
                      <el-col :span="8">
                        <el-form-item label="姓名" prop="companyDesc">
                          <el-input
                            class="w_w"
                            v-model="item.name"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="性别" prop="orgDesc">
                          <el-select
                            class="w_w"
                            v-model="item.gender"
                            placeholder="请选择"
                          >
                            <el-option
                              v-for="(item, index) in genderList"
                              :key="index"
                              :label="item.label"
                              :value="item.label"
                            ></el-option>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="年龄" prop="reporter">
                          <el-input
                            class="w_w"
                            v-model="item.age"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row>
                      <el-col :span="8">
                        <el-form-item label="所在单位及职业">
                          <el-input
                            class="w_w"
                            v-model="item.occupation"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>

                 
                  </div>
                  <el-row>
                      <el-col :span="12">
                        <el-form-item label="备注" prop="kybg.remark">
                          <el-input
                            type="textarea"
                            class="w_w"
                            v-model="ruleForm.kybg.remark"
                            placeholder="请输入"
                          ></el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                  <div></div>
                  <!--                <el-divider></el-divider>-->
                  <!--                                    <el-divider></el-divider>-->
                </div>
              </div>
            </div>
            <!--          现场勘察平面图-->
            <div v-show="editNum == 2">
              <div class="online">
                <span>在线绘制</span>
                <div
                  class="pmtShow"
                  v-if="!ruleForm.kcpmt.kcpmt.id"
                  @click="turnOnline"
                >
                  <i class="el-icon-plus"></i>
                </div>
                <div class="pmt" v-if="ruleForm.kcpmt.kcpmt.id">
                  <el-image
                    style="width: 148px; height: 148px"
                    :src="path + ruleForm.kcpmt.kcpmt.path"
                    :preview-src-list="[path + ruleForm.kcpmt.kcpmt.path]"
                  >
                  </el-image>
                  <div class="deleteImg">
                    <el-button
                      type="danger"
                      icon="el-icon-close"
                      @click="deletePmt"
                      size="mini"
                      circle
                    ></el-button>
                  </div>
                </div>
              </div>
              <div></div>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="勘查日期" prop="kybg.count">
                    <el-date-picker
                      v-model="ruleForm.kcpmt.date"
                      type="datetime"
                      value-format="yyyy年MM月dd日HH时mm分"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="地点" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kcpmt.location"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="车辆" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kcpmt.car"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="出事人" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kcpmt.dsr"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="勘查单位" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kcpmt.unit"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="勘查人员" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kcpmt.kcr"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="被勘查人员" prop="kybg.count">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kcpmt.bkcr"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <!--          公路赔偿事件勘察验查笔录-->
            <div v-show="editNum == 3">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kyjcbl.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="案由" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kyjcbl.caseDesc"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="现场勘验开始时间"
                    prop="kyjcbl.weather"
                    class="change-label-calss"
                  >
                    <el-date-picker
                      v-model="ruleForm.kyjcbl.kyStartTime"
                      type="datetime"
                      value-format="yyyy年MM月dd日HH时mm分"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="现场勘验结束时间"
                    prop="kyjcbl.weather"
                    class="change-label-calss"
                  >
                    <el-date-picker
                      v-model="ruleForm.kyjcbl.kyEndTime"
                      type="datetime"
                      value-format="yyyy年MM月dd日HH时mm分"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="天气" prop="kyjcbl.weather">
                    <el-select
                      v-model="ruleForm.kyjcbl.weather"
                      placeholder="请选择"
                    >
                      <el-option
                        v-for="item in weatherList"
                        :key="item.dictLabel"
                        :label="item.dictLabel"
                        :value="item.dictLabel"
                      >
                      </el-option>
                    </el-select>
                    <!--                <el-input class="w_w" v-model="ruleForm.kyjcbl.weather" placeholder="请输入"></el-input>-->
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="勘验场所" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kyjcbl.address"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <div class="second-title">
                <p></p>
                勘察人
              </div>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(4)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增勘察人</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.kyjcbl.kcrList"
                :key="'kyjcblkcrList' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(4, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="姓名">
                      <el-input
                        class="w_w"
                        v-model="item.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="单位及职务">
                      <el-input
                        class="w_w"
                        v-model="item.occupation"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              <div class="second-title">
                <p></p>
                当事人
              </div>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(7)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增当事人</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.kyjcbl.dsrList"
                :key="'kyjcbldsrList' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(7, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除</el-button
                  >
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人姓名" prop="kyjcbl.byqrName">
                      <el-input
                        class="w_w"
                        v-model="item.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="单位及职务" prop="kyjcbl.byqrName">
                      <el-input
                        class="w_w"
                        v-model="item.occupation"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="被邀请人姓名" prop="kyjcbl.jlrName">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kyjcbl.byrqName"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="单位及职务" prop="kyjcbl.jlrOccupation">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kyjcbl.byqrOccupation"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="记录人姓名" prop="kyjcbl.jlrName">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kyjcbl.jlr.name"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="单位及职务" prop="kyjcbl.jlrOccupation">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.kyjcbl.jlr.occupation"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-form-item label="勘验情况及结果" prop="kyjcbl.jlrOccupation">
                <el-input
                  class="w_w"
                  type="textarea"
                  :rows="8"
                  v-model="ruleForm.kyjcbl.record"
                  placeholder="请输入"
                ></el-input>
              </el-form-item>
            </div>
            <!--          行驶证、驾驶证及身份证复印件-->
            <div v-show="editNum == 4">
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(14)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.zfyj.inners"
                :key="'zfyjinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(14, index)"
                    class="deleteBtn"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    >删除
                  </el-button>
                </el-row>
                <el-form-item label="当事人姓名" prop="kyjcbl.jlrOccupation">
                  <el-input
                    class="w_w"
                    v-model="item.dsr.name"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
                <div style="margin: 10px 0 0 73px">
                  <span>行驶证：</span>
                  <upload
                    style="float: none"
                    @returnRes="UploadImg"
                    @returnResDel="removeImg"
                    :filesList="item.xszList"
                    :different="1"
                    :Index="index"
                    :isChange="true"
                  ></upload>
                </div>
                <div style="margin: 10px 0 0 73px">
                  <span>驾驶证：</span>
                  <upload
                    style="float: none"
                    @returnRes="UploadImg"
                    @returnResDel="removeImg"
                    :filesList="item.jszList"
                    :different="2"
                    :Index="index"
                    :isChange="true"
                  ></upload>
                </div>
                <div style="margin: 10px 0 0 73px">
                  <span>身份证：</span>
                  <upload
                    style="float: none"
                    @returnRes="UploadImg"
                    @returnResDel="removeImg"
                    :filesList="item.sfzList"
                    :different="3"
                    :Index="index"
                    :isChange="true"
                  ></upload>
                </div>
              </div>
            </div>
            <!--          照片-->
            <div v-show="editNum == 5">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="时间" prop="sjspb.saTime">
                    <el-date-picker
                      v-model="ruleForm.zp.date"
                      type="date"
                      value-format="yyyy年MM月dd"
                      placeholder="选择日期"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="桩号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.zp.zh"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="摄影人" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.zp.syr"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(15)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in [...ruleForm.zp.inners]"
                :key="'zpinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(15, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-form-item label="车号" prop="hz.sdAddress">
                  <el-input
                    class="w_w"
                    v-model="item.ch"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
                <div class="online" style="margin-left: 90px">
                  <span>照片</span>
                  <upload
                    style="float: none"
                    :filesList="item.images"
                    @returnRes="UploadImg"
                    @returnResDel="removeImg"
                    :atmLimit="1"
                    :different="5"
                    :subscript="index"
                    :Index="index"
                    :isChange="true"
                  ></upload>
                </div>
              </div>
            </div>
            <!--          事情经过-->
            <div v-show="editNum == 6">
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button type="primary" @click="addOne(20)">新增</el-button>
              </el-row>
              <div
                v-for="(item, index) in ruleForm.sqjg.inners"
                :key="'sqjginners' + index"
              >
                <el-form-item label="事情记录" prop="kyjcbl.weather">
                  <el-input
                    class="w_w"
                    type="textarea"
                    v-model="item.record"
                    :rows="8"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
                <el-form-item label="当事人" prop="kyjcbl.weather">
                  <el-input
                    class="w_w"
                    v-model="item.ext1"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
                <el-form-item label="日期" prop="kyjcbl.weather">
                  <el-date-picker
                    v-model="item.ext2"
                    type="date"
                    value-format="yyyy年MM月dd日"
                    placeholder="选择日期"
                  >
                  </el-date-picker>
                </el-form-item>
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(20, index)"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-divider></el-divider>
              </div>
            </div>
            <!--          公路赔偿事件询问笔录-->
            <div v-show="editNum == 7">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.xwbl.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="时间" prop="kybg.ddTime">
                    <el-date-picker
                      v-model="ruleForm.xwbl.date"
                      type="datetime"
                      value-format="yyyy年MM月dd日HH时mm分"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间"
                      align="right"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="询问人" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.xwbl.xwr"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="记录人" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.xwbl.jlr"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="地点" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.xwbl.dd"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(11)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.xwbl.inners"
                :key="'xwblinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(11, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="与事件关系" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.relation"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="邮编" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.yb"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="姓名" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.person.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="性别" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.person.gender"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="年龄" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.person.age"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="地址" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.person.address"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="电话" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.person.phone"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="职业" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.person.occupation"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
            <!--        公路赔偿事件调查报告  -->
            <div v-show="editNum == 8">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.dcbg.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="案由" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.dcbg.caseDesc"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(13)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增调查人员</el-button
                >
              </el-row>
              <!--DIV的作用是隔离两个v-for-->
              <div>
                <div
                  v-for="(item, index) in ruleForm.dcbg.dcrList"
                  :key="'dcbgdcrList' + index"
                  class="border-line"
                >
                  <el-row style="margin: 0 20px 20px 0; text-align: right">
                    <el-button
                      v-if="index != 0"
                      @click.prevent="removeDomain(13, index)"
                      icon="el-icon-delete"
                      type="danger"
                      size="mini"
                      class="deleteBtn"
                      >删除
                    </el-button>
                  </el-row>
                  <el-row>
                    <el-col :span="8">
                      <el-form-item label="调查人员姓名" prop="kyjcbl.weather">
                        <el-input
                          class="w_w"
                          v-model="item.name"
                          placeholder="请输入"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item
                        label="调查人员证件号"
                        prop="kyjcbl.weather"
                      >
                        <el-input
                          class="w_w"
                          v-model="item.idNumber"
                          placeholder="请输入"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>
              </div>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(12)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item1, index1) in ruleForm.dcbg.inners"
                :key="'dcbginners' + index1"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index1 != 0"
                    @click.prevent="removeDomain(12, index1)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人姓名" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item1.dsr.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人地址" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item1.dsr.address"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人单位名称" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item1.dsr.occupation"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="法定代表人" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item1.dbr"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="车辆所在地" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item1.dsr.carAddress"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="车型" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item1.dsr.carModel"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="车牌" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item1.dsr.carPlate"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <!--                <el-form-item label="备注" prop="kyjcbl.weather">-->
                    <!--                  <el-input class="w_w" v-model="item1.remark" placeholder="请输入"></el-input>-->
                    <!--                </el-form-item>-->
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="事件调查经过及结论"
                      prop="kyjcbl.weather"
                      class="change-label-calss"
                    >
                      <el-input
                        class="w_w"
                        type="textarea"
                        v-model="item1.record"
                        :rows="8"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
            <!--        公路赔偿通知书  -->
            <div v-show="editNum == 9">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.tzs.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(8)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.tzs.inners"
                :key="'tzsinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(8, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除</el-button
                  >
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人姓名" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人地址" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.address"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="法定代表人" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.dlr.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人车牌号" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.carPlate"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人车型" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.carModel"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item
                      label="当事人车辆所在地"
                      prop="kyjcbl.weather"
                      class="change-label-calss"
                    >
                      <el-input
                        class="w_w"
                        v-model="item.dsr.carAddress"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人单位名称" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.occupation"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="事实认定" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        type="textarea"
                        v-model="item.record"
                        :rows="8"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="时间" prop="kyjcbl.weather">
                    <el-date-picker
                      v-model="ruleForm.tzs.date"
                      value-format="yyyy年MM月dd日HH时mm分"
                      type="datetime"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间"
                      align="right"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="地点" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.tzs.address"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <!--              <el-form-item label="赔补偿决定" prop="kyjcbl.weather">-->
              <!--                <el-input class="w_w" type="textarea" v-model="ruleForm.tzs.ext1" placeholder="请输入"></el-input>-->
              <!--              </el-form-item>-->
            </div>
            <!--          公路赔偿事件管理文书送达回证-->
            <div v-show="editNum == 10">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.hz.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="送达地点" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.hz.sdAddress"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="事由" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.hz.caseDesc"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="送达单位" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.hz.sdUnit"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <!--              <el-row>-->
              <!--                <el-col :span="12">-->
              <!--                  <el-form-item label="送达地点" prop="kyjcbl.weather">-->
              <!--                    <el-input class="w_w" v-model="item.sdAddress" placeholder="请输入"></el-input>-->
              <!--                  </el-form-item>-->
              <!--                </el-col>-->
              <!--                <el-col :span="12">-->
              <!--                <el-form-item label="备注" prop="kyjcbl.weather">-->
              <!--                  <el-input class="w_w" v-model="item.remake" placeholder="请输入"></el-input>-->
              <!--                </el-form-item>-->
              <!--                </el-col>-->
              <!--              </el-row>-->
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(10)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.hz.inners"
                :key="'hzinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(10, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="送达文书名称" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.wsmc"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="送达人" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.sdr"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="送达日期" prop="kyjcbl.weather">
                      <el-date-picker
                        v-model="item.sdrq"
                        type="date"
                        value-format="yyyy年MM月dd日"
                        placeholder="选择日期"
                      >
                      </el-date-picker>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="受送达人" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.ssdr"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
            <!--          公路赔偿事件结案报告-->
            <div v-show="editNum == 11">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.jabg.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="事由" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.jabg.caseDesc"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(17)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.jabg.cbrList"
                :key="'jabgcbrList' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(17, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="姓名" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="证件号" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.idNumber"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              <el-row>
                <el-col :span="12">
                  <el-form-item
                    label-width="120px"
                    label="路产赔偿决定"
                    prop="kyjcbl.weather"
                  >
                    <el-input
                      class="w_w"
                      type="textarea"
                      :rows="8"
                      v-model="ruleForm.jabg.pcjd"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="执行情况" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      type="textarea"
                      :rows="8"
                      v-model="ruleForm.jabg.zxqk"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="备注" prop="kyjcbl.remark">
                    <el-input
                      type="textarea"
                      class="w_w"
                      v-model="ruleForm.jabg.remark"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <!--          高速公路路产赔偿协议-->
            <div v-show="editNum == 12">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.pcxy.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="公司名称" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.pcxy.companyDesc"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="大队" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.pcxy.dd"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="中队" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.pcxy.zd"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="路产赔偿协议编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.pcxy.tzsNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="办理单位名称" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.pcxy.handlingUnit"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="路段及桩号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.pcxy.roadDirection"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(18)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.pcxy.inners"
                :key="'pcxyinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(18, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="车型车牌" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.car"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="清单明细" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.lossRecord"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="合计" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.amount"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="中文金额" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.chineseAmount"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="事实认定" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        type="textarea"
                        :rows="8"
                        v-model="item.record"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
            <!--           公路赔（补）偿票据复印件-->
            <div v-show="editNum == 13">
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(16)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.pjfyj.inners"
                :key="'pjfyjinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(16, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除
                  </el-button>
                </el-row>
                <el-form-item label="车牌" prop="kyjcbl.weather">
                  <el-input
                    class="w_w"
                    v-model="item.carPlate"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
                <div class="online" style="margin-left: 75px">
                  <span>复印件</span>
                  <upload
                    style="float: none"
                    @returnRes="UploadImg"
                    @returnResDel="removeImg"
                    :filesList="item.images"
                    :different="6"
                    :Index="index"
                    :isChange="true"
                  ></upload>
                </div>
              </div>
            </div>
            <!-- 公路赔偿通知书存根 -->
            <div v-show="editNum == 14">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="事件编号" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.tzs_cg.caseNumber"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="时间" prop="kyjcbl.weather">
                    <el-date-picker
                      v-model="ruleForm.tzs_cg.date"
                      value-format="yyyy年MM月dd日HH时mm分"
                      type="datetime"
                      format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间"
                      align="right"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="地点" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.tzs_cg.address"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row style="margin: 0 20px 20px 0; text-align: right">
                <el-button
                  type="primary"
                  @click="addOne(21)"
                  icon="el-icon-plus"
                  size="mini"
                  >新增</el-button
                >
              </el-row>
              <div
                v-for="(item, index) in ruleForm.tzs_cg.inners"
                :key="'tzsinners' + index"
                class="border-line"
              >
                <el-row style="margin: 0 20px 20px 0; text-align: right">
                  <el-button
                    v-if="index != 0"
                    @click.prevent="removeDomain(21, index)"
                    icon="el-icon-delete"
                    type="danger"
                    size="mini"
                    class="deleteBtn"
                    >删除</el-button
                  >
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人姓名" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人地址" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.address"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="法定代表人" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.dlr.name"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人车牌号" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.carPlate"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人车型" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.carModel"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item
                      label="当事人车辆所在地"
                      prop="kyjcbl.weather"
                      class="change-label-calss"
                    >
                      <el-input
                        class="w_w"
                        v-model="item.dsr.carAddress"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="当事人单位名称" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.dsr.occupation"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="当事人记录" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.ext1"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="金额" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        v-model="item.amount"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="事实认定" prop="kyjcbl.weather">
                      <el-input
                        class="w_w"
                        type="textarea"
                        v-model="item.record"
                        :rows="8"
                        placeholder="请输入"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="执行人" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.tzs_cg.zxr"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="备注" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.tzs_cg.remark"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="处理人" prop="kyjcbl.weather">
                    <el-input
                      class="w_w"
                      v-model="ruleForm.tzs_cg.clrNames"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="24">
                  <el-form-item
                    label-width="120px"
                    label="法律法规依据："
                    prop="kyjcbl.weather"
                  >
                    违反了《中华人民共和国公路法》第
                    <el-input
                      style="width: 55px"
                      class="w_w"
                      v-model="ruleForm.tzs_cg.lawsAndRegulationsOpt1"
                    ></el-input>
                    条，《公路安全保护条例》第
                    <el-input
                      class="w_w"
                      style="width: 55px"
                      v-model="ruleForm.tzs_cg.lawsAndRegulationsOpt2"
                    ></el-input>
                    条的规定。
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="24">
                  <el-form-item
                    label-width="120px"
                    label="路产赔偿决定："
                    prop="kyjcbl.weather"
                  >
                    根据《中华人民共和国公路法》第
                    <el-input
                      style="width: 55px"
                      class="w_w"
                      v-model="ruleForm.tzs_cg.roadPropertyCompensationOpt1"
                    ></el-input>
                    条，《公路安全保护条例》第
                    <el-input
                      class="w_w"
                      style="width: 55px"
                      v-model="ruleForm.tzs_cg.roadPropertyCompensationOpt2"
                    ></el-input>
                    条的规定，当事人应当赔偿如下。
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </div>
          <span slot="footer" class="dialog-footer">
            <el-button @click="dialogVisible = false">取 消</el-button>
            <el-button type="primary" @click="comfirmDocument">确 定</el-button>
          </span>
        </el-dialog>

        <div v-if="isShow" class="uploadDoc">
          <div class="title">文书填报</div>
          <el-row>
            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>1</p>
                  高速公路路产赔（补）偿事件现场勘验报告
                </div>
                <!--              <el-form-item label="公路赔偿事件现场勘察报告">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[1]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[1]])">在线编辑</el-button> -->
                <div
                  style="
                    margin-right: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  "
                >
                  <upload-file
                    :keyId="fileKey[1]"
                    :filesList="fileKey.doc[fileKey[1]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>

                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload(
                        'kybg',
                        '高速公路路产赔（补）偿事件现场勘验报告'
                      )
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[1], ruleForm.doc[fileKey[1]])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    v-if="ruleForm.doc[fileKey[0]].length < 2"
                    @click="openDialog(1)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="
                      downloadDoc(
                        'kybg',
                        '高速公路路产赔（补）偿事件现场勘验报告'
                      )
                    "
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
              <div class="bg-div">
                <div>
                  <p>2</p>
                  高速公路现场勘察平面图
                </div>
                <div
                  style="
                    margin-right: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  "
                >
                  <upload-file
                    :keyId="fileKey[2]"
                    :filesList="fileKey.doc[fileKey[2]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>
                  <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[2]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[2]])">在线编辑</el-button> -->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload(fileKey[2], '高速公路现场勘察平面图')
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[2], ruleForm.doc[fileKey[2]])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    @click="openDialog(2)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="downloadDoc('kcpmt', '高速公路现场勘察平面图')"
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
            </div>
            <div class="line-container">
              <!-- <div class="bg-div">
                <div>
                  <p>3</p>公路赔偿事件审批表
                </div>

                <div style="margin-right:50px;display: flex;align-items: center;justify-content: space-around;">
                  <upload-file :keyId="fileKey[0]" :filesList="fileKey.doc[fileKey[0]]" @returnRes="_returnRes"
                    @returnResDel="_returnResDel">
                  </upload-file>
                  <el-button style="margin-left: 10px" size="small" type="primary"
                    @click="handleDownload(fileKey[0], '公路赔偿事件审批表')" icon="el-icon-download">模板下载
                  </el-button>
                 
                  <el-button style="margin-left: 10px" size="small" type="success"
                    v-if="ruleForm.doc[fileKey[0]].length < 2" @click="openDialog(0)" icon="el-icon-edit">在线编辑
                  </el-button>
                  <el-button style="margin-left: 10px" size="small" type="warning"
                    @click="downloadDoc('sjspb', '公路赔偿事件审批表')" icon="el-icon-download">下载文书
                  </el-button>
                </div>
              </div> -->
              <!-- <div class="bg-div">
                <div>
                  <p>4</p>公路赔偿事件勘察验查笔录
                </div>
               
                <div style="margin-right:50px;display: flex;align-items: center;justify-content: space-around;">
                  <upload-file :keyId="fileKey[3]" :filesList="fileKey.doc[fileKey[3]]" @returnRes="_returnRes"
                    @returnResDel="_returnResDel">
                  </upload-file>
                  <el-button style="margin-left: 10px" size="small" type="primary"
                    @click="handleDownload('kyjcbl', '公路赔偿事件勘察验查笔录')" icon="el-icon-download">模板下载
                  </el-button>
                 
                  <el-button style="margin-left: 10px" size="small" type="success" @click="openDialog(3)"
                    icon="el-icon-edit">在线编辑
                  </el-button>

                 
                  <el-button style="margin-left: 10px" size="small" type="warning"
                    @click="downloadDoc('kyjcbl', '公路赔偿事件勘察验查笔录')" icon="el-icon-download">下载文书
                  </el-button>
                </div>
              </div> -->
            </div>
            <div class="line-container">
              <!-- <div class="bg-div">
                <div>
                  <p>5</p>公路赔偿事件询问笔录
                </div>
              
                <div style="margin-right:50px;display: flex;align-items: center;justify-content: space-around;">
                  <upload-file :keyId="fileKey[5]" :filesList="fileKey.doc[fileKey[5]]" @returnRes="_returnRes"
                    @returnResDel="_returnResDel">
                  </upload-file>

                  <el-button style="margin-left: 10px" size="small" type="primary"
                    @click="handleDownload(fileKey[5], '公路赔偿事件询问笔录')" icon="el-icon-download">模板下载
                  </el-button>
                
                  <el-button style="margin-left: 10px" size="small" type="success" @click="openDialog(7)"
                    icon="el-icon-edit">在线编辑
                  </el-button>
                  <el-button style="margin-left: 10px" size="small" type="warning"
                    @click="downloadDoc('xwbl', '公路赔偿事件询问笔录')" icon="el-icon-download">下载文书
                  </el-button>
                </div>
              </div> -->

              <!-- <div class="bg-div">
                <div>
                  <p>6</p>公路赔偿事件调查报告
                </div>
               
                <div style="margin-right:50px;display: flex;align-items: center;justify-content: space-around;">
                  <upload-file :keyId="fileKey[6]" :filesList="fileKey.doc[fileKey[6]]" @returnRes="_returnRes"
                    @returnResDel="_returnResDel">
                  </upload-file>
                  <el-button style="margin-left: 10px" size="small" type="primary"
                    @click="handleDownload(fileKey[6], '公路赔偿事件调查报告')" icon="el-icon-download">模板下载
                  </el-button>
                  <el-button style="margin-left: 10px" size="small" type="success" @click="openDialog(8)"
                    icon="el-icon-edit">在线编辑
                  </el-button>
                  <el-button style="margin-left: 10px" size="small" type="warning"
                    @click="downloadDoc('dcbg', '公路赔偿事件调查报告')" icon="el-icon-download">下载文书
                  </el-button>
                </div>
              </div> -->
            </div>

            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>3</p>
                  高速公路路产赔（补）偿通知书
                </div>
                <!--              <el-form-item label="公路赔偿通知书">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[7]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[7]])">在线编辑</el-button> -->
                <div
                  style="
                    margin-right: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  "
                >
                  <upload-file
                    :keyId="fileKey[7]"
                    :filesList="fileKey.doc[fileKey[7]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload(fileKey[7], '高速公路路产赔（补）偿通知书')
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[7])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    @click="openDialog(9)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="downloadDoc('tzs', '高速公路路产赔（补）偿通知书')"
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                  <!-- <el-button style="margin-left: 10px" size="small" type="warning"
                    @click="downloadDoc('tzs_cg', '公路赔偿通知书（存根）')" icon="el-icon-download">下载通知书存根
                  </el-button> -->
                </div>
              </div>
              <div class="bg-div">
                <div>
                  <p>4</p>
                  高速公路路产赔（补）偿通知书（存根）
                </div>
                <!--              <el-form-item label="公路赔偿通知书">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[7]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[7]])">在线编辑</el-button> -->
                <div
                  style="
                    margin-right: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  "
                >
                  <upload-file
                    :keyId="fileKey[14]"
                    :filesList="fileKey.doc[fileKey[14]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload(
                        fileKey[14],
                        '高速公路路产赔（补）偿通知书（存根）'
                      )
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[7])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    @click="openDialog(14)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="
                      downloadDoc(
                        'tzs_cg',
                        '高速公路路产赔（补）偿通知书（存根）'
                      )
                    "
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                  <!-- <el-button style="margin-left: 10px" size="small" type="warning"
                    @click="downloadDoc('tzs_cg', '公路赔偿通知书（存根）')" icon="el-icon-download">下载通知书存根
                  </el-button> -->
                </div>
              </div>
            </div>

            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>5</p>
                  高速公路驾驶证行车证复印件
                </div>
                <!--              <el-form-item label="驾驶证行车证复印件">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[8]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[12]])">在线编辑</el-button> -->
                <div
                  style="
                    margin-right: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  "
                >
                  <upload-file
                    :keyId="fileKey[8]"
                    :filesList="fileKey.doc[fileKey[8]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>

                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload('zfyj', '高速公路驾驶证行车证复印件')
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[8])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    v-if="ruleForm.doc[fileKey[0]].length < 2"
                    @click="openDialog(4)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="downloadDoc('zfyj', '高速公路驾驶证行车证复印件')"
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
              <div class="bg-div">
                <div>
                  <p>6</p>
                  高速公路事件现场照片
                </div>
                <!--              <el-form-item label="照片">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[9]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[9]])">在线编辑</el-button> -->
                <div
                  style="
                    margin-right: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  "
                >
                  <upload-file
                    :keyId="fileKey[9]"
                    :filesList="fileKey.doc[fileKey[9]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="handleDownload(fileKey[9], '高速公路事件现场照片')"
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--             <el-button style="margin-left: 10px" size="small" type="primary"&ndash;&gt;-->
                  <!--              @click="handleEdit(fileKey[9])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    v-if="ruleForm.doc[fileKey[0]].length < 2"
                    @click="openDialog(5)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="downloadDoc('zp', '高速公路事件现场照片')"
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
            </div>
            <div class="line-container">
              <div class="bg-div">
                <div>
                  <p>7</p>
                  高速公路票据复印件
                </div>
                <!--              <el-form-item label="票据复印件">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[10]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[10]])">在线编辑</el-button> -->
                <div style="margin-right: 50px">
                  <upload-file
                    :keyId="fileKey[10]"
                    :filesList="fileKey.doc[fileKey[10]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>

                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="handleDownload(fileKey[10], '高速公路票据复印件')"
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                         @click="handleEdit(fileKey[10])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    @click="openDialog(13)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="downloadDoc('pjfyj', '高速公路票据复印件')"
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
              <div class="bg-div">
                <div>
                  <p>8</p>
                  高速公路路产赔（补）偿通知书送达回证
                </div>
                <!--              <el-form-item label="公路赔偿事件管理文书送达回证">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[11]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[11]])">在线编辑</el-button> -->
                <div
                  style="
                    margin-right: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  "
                >
                  <upload-file
                    :keyId="fileKey[11]"
                    :filesList="fileKey.doc[fileKey[11]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>

                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload(
                        fileKey[11],
                        '高速公路路产赔（补）偿通知书送达回证'
                      )
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[11])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    v-if="ruleForm.doc[fileKey[0]].length < 2"
                    @click="openDialog(10)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="
                      downloadDoc('hz', '高速公路路产赔（补）偿通知书送达回证')
                    "
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
            </div>

            <div class="line-container">
              <div class="bg-div">
                <div class="div-title">
                  <p>9</p>
                  高速公路路产赔（补）偿事件办结报告
                </div>
                <!--              <el-form-item label="公路赔偿事件结案报告">-->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[12]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[12]])">在线编辑</el-button> -->
                <div style="margin-right: 50px">
                  <upload-file
                    :keyId="fileKey[12]"
                    :filesList="fileKey.doc[fileKey[12]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>

                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload(
                        fileKey[12],
                        '高速公路路产赔（补）偿事件办结报告'
                      )
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[12])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    @click="openDialog(11)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="
                      downloadDoc('jabg', '高速公路路产赔（补）偿事件办结报告')
                    "
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
              <div class="bg-div">
                <div>
                  <p>10</p>
                  高速公路路产赔（补）偿协议
                </div>
                <!-- <el-form-item label="高速公路路产赔偿协议"> -->

                <!-- <el-button size="small" type="primary" style="margin-left: 10px" v-if="ruleForm.doc[fileKey[12]].length > 0"
                  @click="handleOnlineEdit(ruleForm.doc[fileKey[12]])">在线编辑</el-button> -->
                <div style="margin-right: 50px">
                  <upload-file
                    :keyId="fileKey[15]"
                    :filesList="fileKey.doc[fileKey[15]]"
                    @returnRes="_returnRes"
                    @returnResDel="_returnResDel"
                  >
                  </upload-file>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="primary"
                    @click="
                      handleDownload(fileKey[15], '高速公路路产赔（补）偿协议')
                    "
                    icon="el-icon-download"
                    >模板下载
                  </el-button>
                  <!--              <el-button style="margin-left: 10px" size="small" type="primary"-->
                  <!--                @click="handleEdit(fileKey[12])">在线编辑</el-button>-->
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="success"
                    @click="openDialog(12)"
                    icon="el-icon-edit"
                    >在线编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="downloadDoc('pcxy', '高速公路路产赔（补）偿协议')"
                    icon="el-icon-download"
                    >下载文书
                  </el-button>
                </div>
              </div>
            </div>
            <el-col :span="24">
              <div class="bg-div">
                <div>
                  <p>11</p>
                  路产损失清单
                </div>
                <!--              <el-form-item label="导出清单">-->
                <div style="margin-right: 50px">
                  <el-button
                    style="margin-left: 10px"
                    size="small"
                    type="warning"
                    @click="handleDC"
                    icon="el-icon-download"
                    >导出清单</el-button
                  >
                </div>
                <!--              </el-form-item>-->
              </div>
            </el-col>
          </el-row>
        </div>
        <div v-else>
          <ShowDoc />
        </div>

        <el-row v-if="isShow">
          <div class="list">
            <div class="title">路产损失清单</div>
            <div
              class="list-item"
              v-for="(item, index) in ruleForm.lossesInfoList"
              :key="index + Date.now()"
            >
              <div>
                <p>{{ index + 1 }}</p>
                名字 <span>{{ item.name }}</span>
              </div>
              <p>
                数量<span>{{ item.count }}</span>
              </p>
              <P
                >单价<span>{{ item.unitPrice }}</span></P
              >
              <p>
                总价格<span>{{ item.subtotal }}</span>
              </p>
            </div>

            <el-form-item label-width="80px" label="总计" prop="claimAmount">
              <el-input
                class="w_w"
                v-model="ruleForm.claimAmount"
                style="width: 164px"
                disabled
              ></el-input>
            </el-form-item>
          </div>
          <div class="record" style="margin-top: 40px">
            <p class="title">赔补偿记录</p>
            <div class="record-item">
              <el-form-item label="赔补偿类型" prop="claimType">
                <el-select
                  class="w_w"
                  v-model="ruleForm.claimType"
                  placeholder="请选择"
                  :disabled="!isShow"
                  style="width: 164px"
                >
                  <el-option
                    v-for="(item, index) in claimTypeList"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="开始处理时间" prop="date">
                <el-date-picker
                  class="w_w"
                  v-model="ruleForm.date"
                  type="date"
                  placeholder="选择日期时间"
                  value-format="yyyy-MM-dd"
                  :disabled="!isShow"
                  style="width: 164px"
                >
                </el-date-picker>
              </el-form-item>
              <br />
              <el-form-item label="应收金额" prop="claimAmount">
                <el-input
                  class="w_w"
                  v-model="ruleForm.claimAmount"
                  disabled
                  style="width: 164px"
                ></el-input>
              </el-form-item>
              <el-form-item label="实收金额" prop="receivedAmount">
                <el-input
                  class="w_w"
                  v-model="ruleForm.receivedAmount"
                  @input="changgeMoney"
                  style="width: 164px"
                  :disabled="!isShow"
                ></el-input>
              </el-form-item>
              <el-form-item label="未收金额" prop="unreceivedAmount">
                <el-input
                  class="w_w"
                  v-model="ruleForm.unreceivedAmount"
                  style="width: 164px"
                ></el-input>
              </el-form-item>
            </div>

            <div class="record-item">
              <el-form-item label="办结日期" prop="completionDate">
                <el-date-picker
                  class="w_w"
                  v-model="ruleForm.completionDate"
                  type="datetime"
                  placeholder="选择日期时间"
                  value-format="yyyy-MM-dd HH:mm"
                  :disabled="!isShow"
                  style="width: 164px"
                >
                </el-date-picker>
              </el-form-item>
              <br />

              <el-form-item label="办结状态" prop="completionStatus">
                <el-select
                  class="w_w"
                  v-model="ruleForm.completionStatus"
                  placeholder="请选择"
                  :disabled="!isShow"
                  style="width: 164px"
                >
                  <el-option
                    v-for="item in completionStatusList"
                    :key="item.id"
                    :label="item.label"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                :rules="
                  ruleForm.completionStatus == 0
                    ? rules.notCompletionReason
                    : {}
                "
                v-show="ruleForm.completionStatus == 0"
                label="未办结原因"
                prop=""
              >
                <el-input
                  class="w_w"
                  v-model="ruleForm.notCompletionReason"
                  style="width: 164px"
                ></el-input>
              </el-form-item>
            </div>
          </div>
        </el-row>
        <!--        <el-divider></el-divider>-->
        <div class="btn">
          <el-button @click="goBack('ruleForm')">返回</el-button>
          <el-button
            type="primary"
            @click="submitForm('ruleForm', 0)"
            v-if="isShow"
            >保存</el-button
          >
          <el-button
            type="primary"
            @click="submitForm('ruleForm', 3)"
            v-show="isShow && ruleForm.completionStatus == 1"
            >提交审核</el-button
          >
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {
  reqDocHandler,
  detailTReportClaimInfo,
  getlistTemplates,
  getonlyOfficeCopy,
  getDocTemplate,
} from "@/api/roadProducts/tReportAccidentInfo";
import { getDicts } from "@/api/system/dict/data";
import axios from "axios";
import {
  saveDoc,
  downLoadDoc,
  CreateRe,
  findDepart,
} from "@/api/roadProducts/tReportClaimInfo.js";
import { editOnlyOffice } from "@/api/compensation/anaysis.js";
import { getUserList } from "@/api/common.js";
import { getToken } from "@/utils/auth";
import upload from "@/components/upload/upload";
import uploadFile from "@/components/upload/uploadFile";
import moment from "moment";
import { downloadGet, download } from "../../utils/request";
import { detailDoc, AllDocDown } from "../../api/roadProducts/tReportClaimInfo";
import ShowDoc from "./showDoc.vue";

export default {
  components: { upload, uploadFile, ShowDoc },
  data() {
    return {
      // 办结状态列表
      completionStatusList: [
        {
          label: "未办结",
          id: 0,
        },
        {
          label: "已办结",
          id: 1,
        },
      ],

      loading: true,
      // 天气列表
      weatherList: [],
      // 路由地址来源
      routerFrom: "",
      // 提交数据的key值
      dataKey: "",
      isShow: false,
      // 对话框
      dialogVisible: false,
      title: "",
      edit: false,
      isShowUp: false,
      fileKey: {
        0: "sjspb",
        1: "kcbg",
        2: "kcpmt",
        3: "kcycbl",
        4: "sqjg",
        5: "xwbl",
        6: "dcbg",
        7: "tzs",
        8: "fyj",
        9: "zp",
        10: "pjfyj",
        11: "hz",
        12: "jabg",
        13: "qd",
        14: "tzs_cg",
        15: "pcxy",
        doc: {
          sjspb: [],
          kcbg: [],
          kcpmt: [],
          kcycbl: [],
          sqjg: [],
          xwbl: [],
          dcbg: [],
          tzs: [],
          fyj: [],
          zp: [],
          pjfyj: [],
          hz: [],
          jabg: [],
          qd: [],
          tzs_cg: [],
          pcxy: [],
        },
      },
      path: "",
      labelWidth: "100px",
      // 具体编辑
      editNum: 14,
      // 当事人信息
      dsrList: [],
      //复选框性别信息
      genderList: [
        {
          label: "男",
        },
        {
          label: "女",
        },
      ],
      ruleForm: {
        businessId: this.$route.query.id,
        status: "",
        handlerDesc: null,
        handler: "",
        claimType: "",
        date: moment(new Date()).format("YYYY-MM-DD"),
        time: moment(new Date()).format("YYYY-MM-DD HH:mm"),
        claimAmount: 0,
        receivedAmount: "",
        unreceivedAmount: "",
        completionDate: "",
        completionStatus: "",
        notCompletionReason: "",
        doc: {
          sjspb: [],
          kcbg: [],
          kcpmt: [],
          kcycbl: [],
          sqjg: [],
          xwbl: [],
          dcbg: [],
          tzs: [],
          fyj: [],
          zp: [],
          pjfyj: [],
          hz: [],
          jabg: [],
          qd: [],
          tzs_cg: [],
          pcxy: [],
        },
        // 公路赔偿事件立案审批表
        sjspb: {
          caseDesc: "",
          caseNumber: "",
          caseSource: "",
          saDate: "",
          inners: [
            {
              dsr: {
                name: "",
                gender: "",
                age: "",
                idNumber: "",
                address: "",
                phone: "",
              },
              dlr: {
                name: "",
                address: "",
                phone: "",
              },
              frmc: "",
              fddbr: "",
              dz: "",
              lxdh: "",
              record: "",
            },
          ],
        },
        // 公路配补偿事件现场勘验报告
        kybg: {
          caseDesc: "",
          count: "",
          faAddress: "",
          faTime: "",
          baUnit: "",
          baPerson: "",
          baTime: "",
          ddTime: "",
          bhPersonList: [
            {
              name: "",
              address: "",
              occupation: "",
            },
          ],
          changeRecord: "",
          record: "",
          kyPersonList: [
            {
              name: "",
              occupation: "",
              divideWork: "",
            },
          ],
          kyStartTime: "",
          kyEndTime: "",
          jzPersonList: [
            {
              name: "",
              gender: "",
              age: "",
              occupation: "",
            },
          ],
          dsrList: [
            {
              carPlate: "",
              carModel: "",
              name: "",
              gender: "",
              age: "",
              address: "",
              occupation: "",
              lossesInfoList: [
                {
                  name: "",
                  unitPrice: "",
                  count: "",
                  subtotal: "",
                },
              ],
            },
          ],
          remake: "",
        },
        // 现场勘察平面图
        kcpmt: {
          kcpmt: {
            id: null,
            path: null,
          },
          record: "",
          unit: "",
          kcr: "",
          bkcr: "",
          date: "",
          location: "",
          car: "",
          dsr: "",
        },
        // 公路赔（补）偿事件勘验检查笔录
        kyjcbl: {
          caseNumber: "",
          caseDesc: "",
          kyStartTime: "",
          kyEndTime: "",
          weather: "",
          address: "",
          kcrList: [
            {
              name: "",
              occupation: "",
            },
          ],
          dsrList: [
            {
              name: "",
              occupation: "",
            },
          ],
          jlr: {
            name: "",
            occupation: "",
          },
          byrqName: "",
          byqrOccupation: "",
          record: "",
        },
        // 事情经过
        sqjg: {
          inners: [
            {
              record: "",
              ext1: "",
              ext2: "",
            },
          ],
        },
        //   公路赔偿事件询问笔录
        xwbl: {
          caseNumber: "",
          date: "",
          dd: "",
          xwr: "",
          jlr: "",
          inners: [
            {
              relation: "",
              yb: "",
              person: {
                name: "",
                gender: "",
                age: "",
                address: "",
                phone: "",
                occupation: "",
              },
            },
          ],
        },
        //   公路赔偿事件调查报告
        dcbg: {
          caseNumber: "",
          caseDesc: "",
          inners: [
            {
              record: "",
              remark: "",
              dbr: "",
              dsr: {
                name: "",
                address: "",
                occupation: "",
                carModel: "",
                carPlate: "",
                carAddress: "",
              },
            },
          ],
          dcrList: [
            {
              name: "",
              idNumber: "",
            },
          ],
        },
        // 公路赔偿通知书
        tzs: {
          caseNumber: "",
          address: "",
          date: "",
          ext1: "",
          zxr: "",
          remake: "",
          inners: [
            {
              record: "",
              dsr: {
                name: "",
                address: "",
                dlr: {
                  name: "",
                },
                carModel: "",
                carPlate: "",
                occupation: "",
                carAddress: "",
              },
            },
          ],
        },
        // 公路赔偿通知书_存根
        tzs_cg: {
          caseNumber: null,
          date: null,
          address: null,
          inners: [
            {
              record: null,
              ext1: null,
              amount: null,
              dsr: {
                name: null,
                address: null,
                carAddress: null,
                carPlate: null,
                carModel: null,
                occupation: null,
                dlr: {
                  name: null,
                },
              },
            },
          ],
          zxr: null,
          remark: null,
          clrNames: null,
          clrAddress: null,
        },
        //  公路赔（补）偿票据复印件
        pjfyj: {
          inners: [
            {
              carPlate: "",
              images: [],
            },
          ],
        },
        // 行驶证、驾驶证及身份证复印件
        zfyj: {
          inners: [
            {
              dsr: {
                name: "",
              },
              xszList: [],
              jszList: [],
              sfzList: [],
            },
          ],
        },
        //   公路赔偿事件结案报告
        jabg: {
          caseNumber: "",
          caseDesc: "",
          pcjd: "",
          zxqk: "",
          cbrList: [
            {
              name: "",
              idNumber: "",
            },
          ],
        },
        //公路赔偿事件管理文书送达回证
        hz: {
          caseNumber: "",
          caseDesc: "",
          sdUnit: "",
          sdAddress: "",
          inners: [
            {
              wsmc: "",
              sdr: "",
              sdrq: "",
              ssdr: "",
              remake: "",
            },
          ],
        },
        //   照片
        zp: {
          date: "",
          zh: "",
          syr: "",
          inners: [
            {
              ch: "",
              images: [],
            },
          ],
        },
        // 高速公路路产赔偿协议
        pcxy: {
          caseNumber: "",
          companyDesc: "",
          dd: "",
          zd: "",
          tzsNumber: "",
          roadDirection: "",
          handlingUnit: "",
          pcbh: "",
          inners: [
            {
              car: "",
              record: "",
              lossRecord: "",
              amount: "",
              chineseAmount: "",
            },
          ],
        },
      },
      rules: {
        notCompletionReason: [
          { required: true, message: "请填写", trigger: "blur" },
        ],

        //   // handler: [{ required: true, message: "请选择", trigger: "change" }],
        //   caseNumber:[{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.divideWork': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.lossesInfoList.name': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.lossesInfoList.count': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.lossesInfoList.unit': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.agent.name': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.agent.occupation': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.agent.address': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.agent.gender': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'dsrList.agent.age': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'sjspb.caseSource': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'sjspb.saDate': [{ required: true, message: "请选择", trigger: "change" }],
        //   'pcxy.handlingUnit': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kybg.count': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kybg.faTime': [{ required: true, message: "请选择", trigger: "change" }],
        //   'kybg.baUnitList': [
        //     { required: true, message: '请选择报案单位', trigger: 'change' }
        //   ],
        //   'kybg.baPerson': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kybg.baTime': [{ required: true, message: "请选择", trigger: "blur" }],
        //   'kybg.ddTime': [{ required: true, message: "请选择 ", trigger: "blur" }],
        //   'kybg.changeRecord': [{ required: true, message: "请填写", trigger: "blur" }],
        //   divideWork: [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kybg.kyStartTime': [{ required: true, message: "请选择", trigger: "change" }],
        //   'kybg.kyEndTime': [{ required: true, message: "请选择", trigger: "change" }],
        //   occupation: [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kcpmt.attachId': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kcpmt.unit': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kcpmt.person': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kcpmt.bPerson': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kcpmt.date': [{ required: true, message: "请选择", trigger: "change" }],
        //   'kyjcbl.weather': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kyjcbl.byqrName': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kyjcbl.byqrOccupation': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kyjcbl.jlrName': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'kyjcbl.jlrOccupation': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'hz.sdUnit': [{ required: true, message: "请填写", trigger: "blur" }],
        //   'hz.sdAddress': [{ required: true, message: "请填写", trigger: "blur" }],
      },
      filesList: [],
      tableData: [],
      multipleSelection: [],
      handlerList: [],
      fileList: [],
      claimTypeList: [
        { value: 1, label: "重大" },
        { value: 2, label: "一般" },
        { value: 3, label: "简易" },
      ],
    };
  },
  created() {
    this.getHandleUser();
    this.path = process.env.VUE_APP_BASE_API;
  },
  mounted() {
    // this.getFileList()
    this.edit = this.$route.query.type ? true : false;
    if (this.$route.query.id) this.getEditData();
    if (
      JSON.parse(localStorage.getItem("pmtUrl"))?.lpId ==
        this.$route.query.id &&
      !this.ruleForm.kcpmt.kcpmt.id
    ) {
      (this.ruleForm.kcpmt.kcpmt.path = JSON.parse(
        localStorage.getItem("pmtUrl")
      ).url),
        (this.ruleForm.kcpmt.kcpmt.id = JSON.parse(
          localStorage.getItem("pmtUrl")
        ).id);
    }
    // 绘制完平面图后弹出框显示
    if (this.routerFrom == "PlanView") {
      this.editNum = 2;
      this.openDialog(2);
      this.dialogVisible = true;
    }
  },
  // 组件内路由守卫
  beforeRouteEnter(to, from, next) {
    next((vm) => {
      vm.routerFrom = from.name;
    });
  },
  methods: {
    // 计算价格
    changgeMoney() {
      let count = 0;
      this.ruleForm.lossesInfoList.forEach((e) => {
        if (e.count && e.unitPrice) {
          this.$set(e, "subtotal", e.count * e.unitPrice);
          count += e.subtotal;
        }
      });
      this.$set(this.ruleForm, "claimAmount", count);
      if (this.ruleForm.receivedAmount > this.ruleForm.claimAmount) {
        this.ruleForm.receivedAmount = this.ruleForm.claimAmount;
      }
      this.ruleForm.unreceivedAmount =
        this.ruleForm.claimAmount - this.ruleForm.receivedAmount;
    },
    async handleDownload(docCode, name) {
      // const id = this.fileList.filter(e => e.name == code)[0]?.data
      // const res = await getonlyOfficeCopy(id)
      // let fileName = res.data.fileName.slice(0, res.data.fileName.length - 5) + '_电子版.docx'
      this.downloadGet(
        `/roadProducts/pbcDocData/download/template/${docCode}`,
        `${name}_电子版.docx`
      );
    },
    async handleDC() {
      this.downloadGet(
        `/roadProducts/tReportClaimInfo/exportLossesInfo/${this.$route.query.id}`,
        `路产损失清单_${new Date().getTime()}.xlsx`
      );
    },
    async handleEdit(code, file) {
      if (file?.length > 0) {
        this.handleOnlineEdit(file);
        return false;
      }
      const id = this.fileList.filter((e) => e.name == code)[0]?.data;
      const res = await getonlyOfficeCopy(id);
      let fileName =
        res.data.fileName.slice(0, res.data.fileName.length - 5) +
        "_电子版.docx";
      const obj = {
        name: fileName,
        attachId: res.data.id,
        ext1: 0,
      };
      const list = this.ruleForm.doc[code].concat([obj]);
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, code, list);
      });
      let obj2 = [
        {
          fileName: fileName,
          fileUrl: res.data.fileUrl,
          id: res.data.id,
          name: fileName,
          status: "success",
          uid: res.data.uid,
          url: process.env.VUE_APP_BASE_API + res.data.fileUrl,
          ext1: 0,
        },
      ];
      this.fileKey.doc[code] = obj2;
      console.log(this.fileKey.doc[code]);
      const res2 = await editOnlyOffice(res.data.id);
      window.localStorage.removeItem("callbackHTML");
      window.localStorage.setItem("callbackHTML", res2);
      // 读取本地保存的html数据，使用新窗口打开
      var newWin = window.open("", "_blank");
      newWin.document.write(localStorage.getItem("callbackHTML"));
      // 关闭输出流
      newWin.document.close();
    },
    // async getFileList() {
    //   const res = await getlistTemplates('pbc')
    //   this.fileList = res.data
    // },
    async handleOnlineEdit(data) {
      const res = await editOnlyOffice(data[0].attachId);
      // 必须要存进localstorage，否则会报错，显示不完全
      window.localStorage.removeItem("callbackHTML");
      window.localStorage.setItem("callbackHTML", res);
      // 读取本地保存的html数据，使用新窗口打开
      var newWin = window.open("", "_blank");
      newWin.document.write(localStorage.getItem("callbackHTML"));
      // 关闭输出流
      newWin.document.close();
    },
    async getHandleUser() {
      const user = this.$store.getters.userInfo;
      await getUserList({ deptId: user.dept.deptId, pageNum: 1 }).then(
        (res) => {
          this.handlerList = res.rows;
          res.rows.find((item) => {
            if (item.userId == "110") {
              console.log(item);
            }
          });
        }
      );
    },
    _returnRes(row, key) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        ext1: 1,
      };
      // this.ruleForm.doc[key].push(obj);
      const list = this.ruleForm.doc[key].concat([obj]);
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, key, list);
      });
    },
    _returnResDel(items, key) {
      const obj = {
        name: items.fileName,
        attachId: items.id,
        ext1: 1,
      };
      const ls = this.ruleForm.doc[key];
      for (let i = 0; i < ls.length; i++) {
        if (ls[i].attachId == obj.attachId) {
          this.ruleForm.doc[key].splice(i, 1);
          break;
        }
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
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
        obj.ext1 = 1;
        obj.response.data.fileUrl = ig[i].fileUrl;
        obj.response.data.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;
        obj.response.data.name = ig[i].fileName;
        obj.response.data.fileName = ig[i].fileName;
        obj.response.data.id = ig[i].id;

        row.name = ig[i].fileName;
        row.attachId = ig[i].id;
        this.ruleForm.doc[key].push(row);
        ls.push(obj);
        this.fileKey.doc[key].push(obj);
      }
      // this.fileKey.doc[key] = ls
    },
    async getEditData() {
      const res = await detailTReportClaimInfo(this.$route.query.id);
      const doc = res.data.doc;
      if (res.data.status == 0 || res.data.status == 1) this.isShow = true;
      // this.ruleForm = {...this.ruleForm,...res.data}
      this.ruleForm.handlerDesc = res.data.handlerDesc;
      this.ruleForm.handler = Number(res.data.handler);
      this.ruleForm.claimType = res.data.claimType;
      this.ruleForm.receivedAmount = res.data.receivedAmount;
      this.ruleForm.lossesInfoList = res.data.lossesInfoList;
      this.ruleForm.completionDate = res.data.completionDate;
      this.ruleForm.completionStatus = res.data.completionStatus;
      this.ruleForm.notCompletionReason = res.data.notCompletionReason;

      for (let key in doc) {
        if (doc[key].length >= 1) this.setFiles(doc[key], key);
      }
      this.changgeMoney();
      this.loading = false;
    },
    submitForm(formName, v) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.setUp(v);
        } else {
          return false;
        }
      });
    },
    setUp(status) {
      if (this.isShowUp) return;
      this.isShowUp = true;
      this.ruleForm.status = status;

      reqDocHandler(this.ruleForm)
        .then((res) => {
          let { code } = res;
          if (code == 200) {
            this.isShowUp = false;
            this.$message({
              message: "提交成功!",
              type: "success",
            });
            setTimeout(() => {
              this.$router.push({
                path: "/compensationManagement/list",
                query: {},
              });
            }, 500);
          }
        })
        .catch((err) => {
          this.isShowUp = false;
        });
    },
    goBack(formName) {
      this.$refs[formName].resetFields();
      this.$router.go(-1);
    },
    // 在线编辑函数
    async openDialog(index) {
      switch (index) {
        case 0:
          this.title = "公路赔偿事件审批表";
          this.dataKey = "sjspb";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { sjspb } = res.data;
            if (sjspb) this.ruleForm.sjspb = sjspb;
            if (
              !this.ruleForm.sjspb.inners ||
              this.ruleForm.sjspb.inners.length == 0
            ) {
              this.ruleForm.sjspb.inners = [
                {
                  dsr: {
                    name: "",
                    gender: "",
                    age: "",
                    idNumber: "",
                    address: "",
                    phone: "",
                  },
                  dlr: {
                    name: "",
                    address: "",
                    phone: "",
                  },
                  frmc: "",
                  fddbr: "",
                  dz: "",
                  lxdh: "",
                  record: "",
                },
              ];
            }
            this.ruleForm.sjspb.inners = this.ruleForm.sjspb.inners.map(
              (item) => {
                if (!item.dsr || item.dsr == {}) {
                  item.dsr = {
                    name: "",
                    gender: "",
                    age: "",
                    idNumber: "",
                    address: "",
                    phone: "",
                  };
                }
                if (!item.dlr || item.dlr == {}) {
                  item.dlr = {
                    name: "",
                    address: "",
                    phone: "",
                  };
                }
                return item;
              }
            );
            this.dsrList = res.data.dsrList;
          });
          break;
        case 1:
          this.title = "高速公路路产赔（补）偿事件现场勘验报告";
          this.dataKey = "kybg";
          await detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { kybg } = res.data;
            if (kybg) this.ruleForm.kybg = kybg;
            if (!this.ruleForm.kybg.bhPersonList) {
              this.ruleForm.kybg.bhPersonList = [
                {
                  name: "",
                  address: "",
                  occupation: "",
                },
              ];
            }
            if (!this.ruleForm.kybg.kyPersonList) {
              this.ruleForm.kybg.kyPersonList = [
                {
                  name: "",
                  occupation: "",
                  divideWork: "",
                },
              ];
            }
            if (!this.ruleForm.kybg.jzPersonList) {
              this.ruleForm.kybg.jzPersonList = [
                {
                  name: "",
                  gender: "",
                  age: "",
                  occupation: "",
                },
              ];
            }
            if (!this.ruleForm.kybg.dsrList) {
              this.ruleForm.kybg.dsrList = [
                {
                  carPlate: "",
                  carModel: "",
                  name: "",
                  gender: "",
                  age: "",
                  address: "",
                  occupation: "",
                  lossesInfoList: [
                    {
                      name: "",
                      unitPrice: "",
                      count: "",
                      subtotal: "",
                    },
                  ],
                },
              ];
            }
            this.dsrList = res.data.dsrList;
          });
          this.ruleForm.kybg.bhPersonList = this.ruleForm.kybg.bhPersonList.map(
            (item) => {
              item.address =
                this.$store.state.user.userInfo.companyName +
                this.$store.state.user.userInfo.dept.deptName;
              return item;
            }
          );
          break;
        case 2:
          this.title = "高速公路现场勘察平面图";
          this.dataKey = "kcpmt";
          await detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { kcpmt } = res.data;
            if (kcpmt) this.ruleForm.kcpmt = kcpmt;
            if (!this.ruleForm.kcpmt.kcpmt) {
              this.ruleForm.kcpmt.kcpmt = {
                id: "",
                path: "",
              };
            }
            this.dsrList = res.data.dsrList;
          });
          let lpId = JSON.parse(localStorage.getItem("pmtUrl"))?.lpId;
          if (this.$route.query.id == lpId) {
            this.ruleForm.kcpmt.kcpmt.id = JSON.parse(
              localStorage.getItem("pmtUrl")
            ).id;
            this.ruleForm.kcpmt.kcpmt.path = JSON.parse(
              localStorage.getItem("pmtUrl")
            ).url;
          }
          break;
        case 3:
          this.title = "公路赔偿事件勘察验查笔录";
          this.dataKey = "kyjcbl";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { kyjcbl } = res.data;
            if (kyjcbl) this.ruleForm.kyjcbl = kyjcbl;
            if (
              !this.ruleForm.kyjcbl.kcrList ||
              this.ruleForm.kyjcbl.kcrList.length == 0
            ) {
              this.ruleForm.kyjcbl.kcrList = [
                {
                  name: "",
                  occupation: "",
                },
              ];
            }
            if (
              !this.ruleForm.kyjcbl.dsrList ||
              this.ruleForm.kyjcbl.dsrList.length == 0
            ) {
              this.ruleForm.kyjcbl.dsrList = [
                {
                  name: "",
                  occupation: "",
                },
              ];
            }
            if (!this.ruleForm.kyjcbl.jlr) {
              this.ruleForm.kyjcbl.jlr = {
                name: "",
                occupation: "",
              };
            }
            this.dsrList = res.data.dsrList;
          });
          getDicts("report_road_weather_type").then((res) => {
            this.weatherList = res.data;
          });
          break;
        case 4:
          this.title = "高速公路驾驶证行车证复印件";
          this.dataKey = "zfyj";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { zfyj } = res.data;
            if (zfyj) this.ruleForm.zfyj = zfyj;
            if (
              !this.ruleForm.zfyj.inners ||
              this.ruleForm.zfyj.inners.length == 0
            ) {
              this.ruleForm.zfyj.inners = [
                {
                  dsr: {
                    name: "",
                  },
                  xszList: [],
                  jszList: [],
                  sfzList: [],
                },
              ];
            }
            this.ruleForm.zfyj.inners = this.ruleForm.zfyj.inners.map(
              (item) => {
                if (!item.xszList) item.xszList = [];
                if (!item.jszList) item.jszList = [];
                if (!item.sfzList) item.sfzList = [];
                return item;
              }
            );
            this.ruleForm.zfyj.inners = this.ruleForm.zfyj.inners.map(
              (item) => {
                if (!item.dsr)
                  item.dsr = {
                    name: "",
                  };
                item.jszList.forEach((item) => {
                  item.url = this.path + item.path;
                });
                item.sfzList.forEach((item) => {
                  item.url = this.path + item.path;
                });
                item.xszList.forEach((item) => {
                  item.url = this.path + item.path;
                });
                return item;
              }
            );
            this.dsrList = res.data.dsrList;
          });
          break;
        case 5:
          this.title = "高速公路事件现场照片";
          this.dataKey = "zp";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { zp } = res.data;
            if (zp) {
              this.ruleForm.zp = zp;
            }
            if (
              !this.ruleForm.zp.inners ||
              this.ruleForm.zp.inners.length == 0
            ) {
              this.ruleForm.zp.inners = [
                {
                  ch: "",
                  images: [],
                },
              ];
            }
            this.ruleForm.zp.inners = this.ruleForm.zp.inners.map((item) => {
              if (!item.images) item.images = [];
              item.images.forEach((item1) => {
                if (item1.id) {
                  item1.url = this.path + item1.path;
                }
              });
              return item;
            });
            // if(this.ruleForm.zp.inners[0].images[0]?.id)
            // {
            //   this.ruleForm.zp.inners.map((item) => {
            //     item.images.forEach((item) => {
            //       item.url = this.path + item.path
            //     })
            //   })
            // }
            this.dsrList = res.data.dsrList;
          });
          break;
        case 6:
          this.title = "事情经过";
          this.dataKey = "sqjg";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { sqjg } = res.data;
            if (sqjg) this.ruleForm.sqjg = sqjg;
            if (
              !this.ruleForm.sqjg.inners ||
              this.ruleForm.sqjg.inners.length == 0
            ) {
              this.ruleForm.sqjg.inners = [
                {
                  record: "",
                  ext1: "",
                  ext2: "",
                },
              ];
            }
            this.dsrList = res.data.dsrList;
          });
          break;
        case 7:
          this.title = "公路赔偿事件询问笔录";
          this.dataKey = "xwbl";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { xwbl } = res.data;
            if (xwbl) this.ruleForm.xwbl = xwbl;
            if (
              !this.ruleForm.xwbl.inners ||
              this.ruleForm.xwbl.inners?.length == 0
            ) {
              this.ruleForm.xwbl.inners = [
                {
                  relation: "",
                  yb: "",
                  person: {
                    name: "",
                    gender: "",
                    age: "",
                    address: "",
                    phone: "",
                    occupation: "",
                  },
                },
              ];
            }
            this.ruleForm.xwbl.inners = this.ruleForm.xwbl.inners.map(
              (item) => {
                if (!item.person || item.person == {}) {
                  item.person = {
                    name: "",
                    gender: "",
                    age: "",
                    address: "",
                    phone: "",
                    occupation: "",
                  };
                }
                return item;
              }
            );
            this.dsrList = res.data.dsrList;
          });
          break;
        case 8:
          this.title = "公路赔偿事件调查报告";
          this.dataKey = "dcbg";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { dcbg } = res.data;
            if (dcbg) this.ruleForm.dcbg = dcbg;
            if (
              !this.ruleForm.dcbg.inners ||
              this.ruleForm.dcbg.inners.length == 0
            ) {
              this.ruleForm.dcbg.inners = [
                {
                  record: "",
                  remark: "",
                  dbr: "",
                  dsr: {
                    name: "",
                    address: "",
                    occupation: "",
                    carModel: "",
                    carPlate: "",
                    carAddress: "",
                  },
                },
              ];
            }
            if (
              !this.ruleForm.dcbg.dcrList ||
              this.ruleForm.dcbg.dcrList.length == 0
            ) {
              this.ruleForm.dcbg.dcrList = [
                {
                  name: "",
                  idNumber: "",
                },
              ];
            }
            this.ruleForm.dcbg.inners = this.ruleForm.dcbg.inners;
            if (
              !this.ruleForm.dcbg.inners[0].dsr ||
              this.ruleForm.dcbg.inners[0].dsr == {}
            ) {
              this.ruleForm.dcbg.inners[0].dsr = {
                name: "",
                address: "",
                occupation: "",
                carModel: "",
                carPlate: "",
                carAddress: "",
              };
            }
            this.dsrList = res.data.dsrList;
          });
          break;
        case 9:
          this.title = "高速公路路产赔（补）偿通知书";
          this.dataKey = "tzs";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { tzs } = res.data;
            if (tzs) this.ruleForm.tzs = tzs;
            if (
              !this.ruleForm.tzs.inners ||
              this.ruleForm.tzs.inners.length == 0
            ) {
              this.ruleForm.tzs.inners = [
                {
                  record: "",
                  dsr: {
                    name: "",
                    address: "",
                    dlr: {
                      name: "",
                    },
                    carModel: "",
                    carPlate: "",
                    occupation: "",
                    carAddress: "",
                  },
                },
              ];
            }
            this.ruleForm.tzs.inners = this.ruleForm.tzs.inners.map((item) => {
              if (!item.dsr || item.dsr == {}) {
                item.dsr = {
                  name: "",
                  address: "",
                  dlr: {
                    name: "",
                  },
                  carModel: "",
                  carPlate: "",
                  occupation: "",
                  carAddress: "",
                };
              }
              if (!item.dsr.dlr || item.dsr.dlr == {}) {
                item.dsr.dlr = {
                  name: "",
                };
              }
              return item;
            });
            this.dsrList = res.data.dsrList;
          });
          break;
        case 10:
          this.title = "高速公路路产赔（补）偿通知书送达回证";
          this.dataKey = "hz";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { hz } = res.data;
            if (hz) this.ruleForm.hz = hz;
            if (
              !this.ruleForm.hz.inners ||
              this.ruleForm.hz.inners.length == 0
            ) {
              this.ruleForm.hz.inners = [
                {
                  wsmc: "",
                  sdr: "",
                  sdrq: "",
                  ssdr: "",
                  remake: "",
                },
              ];
            }
            this.dsrList = res.data.dsrList;
          });
          break;
        case 11:
          this.title = "高速公路路产赔（补）偿事件办结报告";
          this.dataKey = "jabg";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { jabg } = res.data;
            if (jabg) this.ruleForm.jabg = jabg;
            if (
              !this.ruleForm.jabg.cbrList ||
              this.ruleForm.jabg.cbrList.length == 0
            ) {
              this.ruleForm.jabg.cbrList = [
                {
                  name: "",
                  idNumber: "",
                },
              ];
            }
            this.dsrList = res.data.dsrList;
          });
          break;
        case 12:
          this.title = "高速公路路产赔（补）偿协议";
          this.dataKey = "pcxy";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { pcxy } = res.data;
            if (pcxy) this.ruleForm.pcxy = pcxy;
            if (
              !this.ruleForm.pcxy.inners ||
              this.ruleForm.pcxy.inners.length == 0
            ) {
              this.ruleForm.pcxy.inners = [
                {
                  car: "",
                  record: "",
                  lossRecord: "",
                  amount: "",
                  chineseAmount: "",
                },
              ];
            }
            this.dsrList = res.data.dsrList;
          });
          break;
        case 13:
          this.title = "高速公路票据复印件";
          this.dataKey = "pjfyj";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { pjfyj } = res.data;
            if (pjfyj) this.ruleForm.pjfyj = pjfyj;
            if (
              !this.ruleForm.pjfyj.inners ||
              this.ruleForm.pjfyj.inners.length == 0
            ) {
              this.ruleForm.pjfyj.inners = [
                {
                  carPlate: "",
                  images: [],
                },
              ];
            }
            this.ruleForm.pjfyj.inners = this.ruleForm.pjfyj.inners.map(
              (item) => {
                if (!item.images) item.images = [];
                item.images.forEach((item1) => {
                  if (item1.id) item1.url = this.path + item1.path;
                });
                return item;
              }
            );
            // if(!this.ruleForm.pjfyj.inners[0].images) this.ruleForm.pjfyj.inners[0].images = []
            // if(this.ruleForm.pjfyj.inners[0].images[0]?.id)
            //   this.ruleForm.pjfyj.inners= this.ruleForm.pjfyj.inners.map((item) => {
            //   item.images.forEach((item) => {
            //     item.url = this.path + item.path
            //   })
            //   return item
            // })
            this.dsrList = res.data.dsrList;
          });
          break;
        case 14:
          this.title = "高速公路路产赔（补）偿通知书（存根）";
          this.dataKey = "tzs_cg";
          detailDoc(this.$route.query.id, this.dataKey).then((res) => {
            const { tzs_cg } = res.data;
            console.log(tzs_cg);
            if (tzs_cg) this.ruleForm.tzs_cg = tzs_cg;
            if (
              !this.ruleForm.tzs_cg.inners ||
              this.ruleForm.tzs_cg.inners.length == 0
            ) {
              this.ruleForm.tzs_cg.inners = [
                {
                  record: null,
                  ext1: null,
                  amount: null,
                  dsr: {
                    name: null,
                    address: null,
                    carAddress: null,
                    carPlate: null,
                    carModel: null,
                    occupation: null,
                    dlr: {
                      name: null,
                    },
                  },
                },
              ];
            }
            this.ruleForm.tzs_cg.inners = this.ruleForm.tzs_cg.inners.map(
              (item) => {
                if (!item.dsr || item.dsr == {}) {
                  item.dsr = {
                    name: null,
                    address: null,
                    carAddress: null,
                    carPlate: null,
                    carModel: null,
                    occupation: null,
                    dlr: {
                      name: null,
                    },
                  };
                }
                if (!item.dsr.dlr || item.dsr.dlr == {}) {
                  item.dsr.dlr = {
                    name: null,
                  };
                }
                return item;
              }
            );
          });
      }

      this.dialogVisible = true;
      this.editNum = index;
    },
    // 提交数据
    comfirmDocument() {
      switch (this.dataKey) {
        case "sjspb":
          this.docSendData({ sjspb: this.ruleForm.sjspb });
          break;
        case "kybg":
          this.docSendData({ kybg: this.ruleForm.kybg });
          break;
        case "kcpmt":
          this.docSendData({ kcpmt: this.ruleForm.kcpmt });
          break;
        case "kyjcbl":
          this.docSendData({ kyjcbl: this.ruleForm.kyjcbl });
          break;
        case "zfyj":
          this.docSendData({ zfyj: this.ruleForm.zfyj });
          break;
        case "zp":
          this.docSendData({ zp: this.ruleForm.zp });
          break;
        case "sqjg":
          this.docSendData({ sqjg: this.ruleForm.sqjg });
          break;
        case "xwbl":
          this.docSendData({ xwbl: this.ruleForm.xwbl });
          break;
        case "dcbg":
          this.docSendData({ dcbg: this.ruleForm.dcbg });
          break;
        case "tzs":
          this.docSendData({ tzs: this.ruleForm.tzs });
          break;
        case "hz":
          this.docSendData({ hz: this.ruleForm.hz });
          break;
        case "jabg":
          this.docSendData({ jabg: this.ruleForm.jabg });
          break;
        case "pcxy":
          this.docSendData({ pcxy: this.ruleForm.pcxy });
          break;
        case "pjfyj":
          this.docSendData({ pjfyj: this.ruleForm.pjfyj });
          break;
        case "tzs_cg":
          this.docSendData({ tzs_cg: this.ruleForm.tzs_cg });
      }
    },
    // 生成勘验记录
    createRecord() {
      CreateRe(this.$route.query.id, this.dataKey, {
        dsrList: this.ruleForm.kybg.dsrList,
      }).then((res) => {
        this.ruleForm.kybg.record = res.data;
      });
    },

    // 表单发送数据
    async docSendData(data) {
      await saveDoc(this.$route.query.id, this.dataKey, data).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg);
        } else {
          this.$message(res.msg);
        }
        this.dialogVisible = false;
      });
    },
    // 平面图在线编辑函数
    turnOnline() {
      let res = this.$store.state.permission.routes.find((item) => {
        return item.name == "CompensationManagement";
      });
      let data = res.children.some((item1) => {
        if (item1.name == "PlanView") return true;
      });
      if (data) {
        this.$router.push({
          path: `/compensationManagement/planView?id=${this.$route.query.id}`,
        });
      } else {
        this.$message.error("没有页面权限");
      }
    },
    // 选择路产改变
    roadProChange(e, index, index1) {
      this.ruleForm.kybg.dsrList[index].lossesInfoList[index1] = e;
    },
    // 路产价格改变
    priceChange(index, index1) {
      this.ruleForm.kybg.dsrList[index].lossesInfoList[index1].subtotal =
        this.ruleForm.kybg.dsrList[index].lossesInfoList[index1].count *
        this.ruleForm.kybg.dsrList[index].lossesInfoList[index1].unitPrice;
    },
    // 删除平面图
    deletePmt() {
      localStorage.removeItem("pmtUrl");
      this.ruleForm.kcpmt.kcpmt.id = null;
      this.ruleForm.kcpmt.kcpmt.path = null;
    },
    // 添加人员函数
    addOne(val, index) {
      switch (val) {
        case 1:
          this.ruleForm.kybg.bhPersonList.push({
            name: "",
            address: "",
            occupation: "",
          });
          break;
        case 2:
          this.ruleForm.kybg.kyPersonList.push({
            name: "",
            occupation: "",
            divideWork: "",
          });
          break;
        case 3:
          this.ruleForm.kybg.jzPersonList.push({
            name: "",
            gender: "",
            age: "",
            occupation: "",
          });
          break;
        case 4:
          this.ruleForm.kyjcbl.kcrList.push({
            name: "",
            occupation: "",
          });
          break;
        case 5:
          this.ruleForm.jabg.cbrList.push({
            name: "",
            idNumber: "",
          });
          break;
        case 6:
          this.ruleForm.sjspb.inners.push({
            dsr: {
              name: "",
              gender: "",
              age: "",
              idNumber: "",
              address: "",
              phone: "",
            },
            dlr: {
              name: "",
              address: "",
              phone: "",
            },
            frmc: "",
            fddbr: "",
            dz: "",
            lxdh: "",
            record: "",
          });
          break;
        case 7:
          this.ruleForm.kyjcbl.dsrList.push({
            name: "",
            occupation: "",
          });
          break;
        case 8:
          this.ruleForm.tzs.inners.push({
            record: "",
            dsr: {
              name: "",
              address: "",
              dlr: {
                name: "",
              },
              carModel: "",
              carPlate: "",
              occupation: "",
              carAddress: "",
            },
          });
          break;
        case 9:
          this.ruleForm.kybg.dsrList.push({
            carPlate: "",
            carModel: "",
            name: "",
            gender: "",
            age: "",
            address: "",
            occupation: "",
            lossesInfoList: [
              {
                name: "",
                unitPrice: "",
                count: "",
                subtotal: "",
              },
            ],
          });
          break;
        case 10:
          this.ruleForm.hz.inners.push({
            wsmc: "",
            sdr: "",
            sdrq: "",
            ssdr: "",
            remake: "",
          });
          break;
        case 11:
          this.ruleForm.xwbl.inners.push({
            relation: "",
            yb: "",
            person: {
              name: "",
              gender: "",
              age: "",
              address: "",
              phone: "",
              occupation: "",
            },
          });
          break;
        case 12:
          this.ruleForm.dcbg.inners.push({
            record: "",
            remark: "",
            dbr: "",
            dsr: {
              name: "",
              address: "",
              occupation: "",
              carModel: "",
              carPlate: "",
              carAddress: "",
            },
          });
          break;
        case 13:
          this.ruleForm.dcbg.dcrList.push({
            name: "",
            idNumber: "",
          });
          break;
        case 14:
          this.ruleForm.zfyj.inners.push({
            dsr: {
              name: "",
            },
            xszList: [],
            jszList: [],
            sfzList: [],
          });
          break;
        case 15:
          this.ruleForm.zp.inners.push({
            ch: "",
            images: [],
          });
          break;
        case 16:
          this.ruleForm.pjfyj.inners.push({
            carPlate: "",
            images: [],
          });
          break;
        case 17:
          this.ruleForm.jabg.cbrList.push({
            name: "",
            idNumber: "",
          });
          break;
        case 18:
          this.ruleForm.pcxy.inners.push({
            car: "",
            record: "",
            lossRecord: "",
            amount: "",
            chineseAmount: "",
          });
          break;
        case 19:
          this.ruleForm.kybg.dsrList[index].lossesInfoList.push({
            name: "",
            unitPrice: "",
            count: "",
            subtotal: "",
          });
          break;
        case 20:
          this.ruleForm.sqjg.inners.push({
            record: "",
            ext1: "",
            ext2: "",
          });
          break;
        case 21:
          this.ruleForm.tzs_cg.inners.push({
            record: null,
            ext1: null,
            amount: null,
            dsr: {
              name: null,
              address: null,
              carAddress: null,
              carPlate: null,
              carModel: null,
              occupation: null,
              dlr: {
                name: null,
              },
            },
          });
          break;
      }
    },
    //   删除人员函数
    removeDomain(item, index, index1) {
      switch (item) {
        case 1:
          this.ruleForm.kybg.bhPersonList.splice(index, 1);
          break;
        case 2:
          this.ruleForm.kybg.kyPersonList.splice(index, 1);
          break;
        case 3:
          this.ruleForm.kybg.jzPersonList.splice(index, 1);
          break;
        case 4:
          this.ruleForm.kyjcbl.kcrList.splice(index, 1);
          break;
        case 5:
          this.ruleForm.jabg.cbrList.splice(index, 1);
          break;
        case 6:
          this.ruleForm.sjspb.inners.splice(index, 1);
          break;
        case 7:
          this.ruleForm.kyjcbl.dsrList.splice(index, 1);
          break;
        case 8:
          this.ruleForm.tzs.inners.splice(index, 1);
          break;
        case 9:
          this.ruleForm.kybg.dsrList.splice(index, 1);
          break;
        case 10:
          this.ruleForm.hz.inners.splice(index, 1);
          break;
        case 11:
          this.ruleForm.xwbl.inners.splice(index, 1);
          break;
        case 12:
          this.ruleForm.dcbg.inners.splice(index, 1);
          break;
        case 13:
          this.ruleForm.dcbg.dcrList.splice(index, 1);
          break;
        case 14:
          this.ruleForm.zfyj.inners.splice(index, 1);
          break;
        case 15:
          this.ruleForm.zp.inners.splice(index, 1);
          break;
        case 16:
          this.ruleForm.pjfyj.inners.splice(index, 1);
          break;
        case 17:
          this.ruleForm.jabg.cbrList.splice(index, 1);
          break;
        case 18:
          this.ruleForm.pcxy.inners.splice(index, 1);
          break;
        case 19:
          this.ruleForm.kybg.dsrList[index1].lossesInfoList.splice(index, 1);
          break;
        case 20:
          this.ruleForm.sqjg.inners.splice(index, 1);
          break;
        case 21:
          this.ruleForm.tzs_cg.inners.splice(index, 1);
      }
    },
    //  上传图片触发函数
    UploadImg(data) {
      if (data.different == 0) {
        this.ruleForm.kcpmt.kcpmt.id = data.id;
        this.ruleForm.kcpmt.kcpmt.path = data.fileUrl;
      } else if (data.different == 1) {
        this.ruleForm.zfyj.inners[data.Index].xszList.push({
          id: data.id,
          path: data.fileUrl,
          url: this.path + data.fileUrl,
        });
      } else if (data.different == 2) {
        this.ruleForm.zfyj.inners[data.Index].jszList.push({
          id: data.id,
          path: data.fileUrl,
          url: this.path + data.fileUrl,
        });
      } else if (data.different == 3) {
        this.ruleForm.zfyj.inners[data.Index].sfzList.push({
          id: data.id,
          path: data.fileUrl,
          url: this.path + data.fileUrl,
        });
      } else if (data.different == 4) {
        this.ruleForm.dsrList[data.subscript].images.push({
          id: data.id,
          path: data.fileUrl,
          url: this.path + data.fileUrl,
        });
      } else if (data.different == 5) {
        this.ruleForm.zp.inners[data.Index].images.push({
          id: data.id,
          path: data.fileUrl,
          url: this.path + data.fileUrl,
        });
      } else if (data.different == 6) {
        this.ruleForm.pjfyj.inners[data.Index].images.push({
          id: data.id,
          path: data.fileUrl,
          url: this.path + data.fileUrl,
        });
      }
    },
    // 删除照片
    removeImg(data) {
      if (data.different == 0) {
        this.ruleForm.kcpmt.image = {
          id: "",
          path: "",
        };
      } else if (data.different == 1) {
        this.ruleForm.zfyj.inners[data.Index].xszList =
          this.ruleForm.zfyj.inners[data.Index].xszList.filter((item) => {
            if (item.id != data.id) {
              return item;
            }
          });
      } else if (data.different == 2) {
        this.ruleForm.zfyj.inners[data.Index].jszList =
          this.ruleForm.zfyj.inners[data.Index].xszList.filter((item) => {
            if (item.id != data.id) {
              return item;
            }
          });
      } else if (data.different == 3) {
        this.ruleForm.zfyj.inners[data.Index].sfzList =
          this.ruleForm.zfyj.inners[data.Index].sfzList.filter((item) => {
            if (item.id != data.id) {
              return item;
            }
          });
      } else if (data.different == 4) {
        this.ruleForm.dsrList[data.subscript].images = this.ruleForm.dsrList[
          data.subscript
        ].images.filter((item) => {
          if (item.id != data.id) {
            return item;
          }
        });
      } else if (data.different == 5) {
        this.ruleForm.zp.inners[data.subscript].images =
          this.ruleForm.zp.inners[data.subscript].images.filter((item) => {
            if (item.id != data.id) {
              return item;
            }
          });
      }
    },
    // 文书下载
    downloadDoc(item, name) {
      // if(this.editNum ==14) {
      //   this.$message.error('请先编辑文书！')
      // }else{
      axios({
        method: "get",
        headers: { Authorization: "Bearer " + getToken() },
        url:
          process.env.VUE_APP_BASE_API +
          `/roadProducts/pbcDocData/downloadDoc/${this.$route.query.id}/${item}`,
      }).then((res) => {
        let arr = res.headers["content-disposition"].split(".")[1];
        let arr1 = arr.split(";")[0];
        downloadGet(
          `/roadProducts/pbcDocData/downloadDoc/${this.$route.query.id}/${item}`,
          name + "." + arr1
        );
      });
      // }
    },
    //   全部文书下载
    allDocDownLoad() {
      download(
        `/roadProducts/pbcDocData/downloadAll/${this.$route.query.id}`,
        {},
        "赔补偿.zip"
      );
    },
  },
  beforeDestroy() {
    localStorage.removeItem("pmtUrl");
  },
};
</script>

<style lang="scss" scoped>
::v-deep .uploadStyle .upload-demo {
  position: relative;

  .el-upload-list {
    position: absolute;
    top: 150%;
    left: -375%;
    transform: translate(0%, -50%);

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
  height: 117px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  position: relative;
}

.uploadDoc {
  margin-top: 20px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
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

.bg-div {
  margin-left: 18px;
  margin-bottom: 12px;
  width: 48%;
  min-height: 62px;
  padding: 28px 0;
  background: #f8f8f9;
  display: flex;
  justify-content: space-between;
  align-items: center;

  div {
    display: flex;
    text-align: center;
    justify-content: center;
    align-items: center;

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

  .div-title {
    overflow: hidden;
  }
}

.list {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  padding-bottom: 10px;
  margin-top: 20px;

  .list-item {
    display: flex;
    margin: 10px 0 10px 16px;

    div {
      display: flex;
      text-align: center;
      justify-content: center;
      align-items: center;
      color: #6884b4;

      p {
        margin: 0;
        width: 22px;
        height: 22px;
        background: #ded9ef;
        border-radius: 50%;
        font-size: 12px;
        font-family: Arial;
        font-weight: 400;
        color: #0084ff;
        line-height: 22px;
        margin: 0 11px 0 20px;
      }

      span {
        color: #1f2c33;
        margin-left: 15px;
      }
    }

    p {
      font-size: 14px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      color: #6884b4;
      line-height: 18px;
      margin-left: 50px;

      span {
        color: #1f2c33;
        margin-left: 15px;
      }
    }
  }
}

.record {
  //height: 129px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  div {
    display: flex;
    margin-left: 10px;
  }
}

.line-container {
  display: flex;
}

.border-line {
  border: 1px solid #fce5e5;
  margin-bottom: 20px;
  padding: 15px;
}

.second-title {
  height: 14px;
  font-size: 14px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  color: #0083fe;
  display: flex;
  margin: 20px 0;
  align-items: center;

  //justify-content: center;
  p {
    margin-right: 8px;
    width: 17px;
    height: 17px;
    border: 1px solid #0084ff;
    border-radius: 50%;
  }
}

.title-second {
  font-size: 14px;
  font-weight: bold;
}

.btn {
  margin-top: 40px;
  text-align: center;
}

::v-deep .el-input {
  width: 180px;
}

::v-deep .el-input .el-input__inner {
  width: 100%;
}

::v-deep .el-textarea {
  width: 300px;
}

.el-textarea .el-textarea__inner {
  width: 100%;
}

.change-label-calss ::v-deep .el-form-item__label {
  line-height: 20px;
}

::v-deep .el-form-item__label {
  width: 150px;
}

::v-deep .el-form-item__content {
  margin-left: 0px !important;
}

//上传文件样式
::v-deep .avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.online {
  display: flex;
  margin-left: 58px;

  span {
    margin-right: 16px;
    font-size: 14px;
    color: #606266;
    font-weight: 700;
  }

  .pmtShow {
    text-align: center;
    background-color: #fbfdff;
    border: 1px dashed #c0ccda;
    margin-bottom: 10px;
    border-radius: 6px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    width: 148px;
    height: 148px;
    cursor: pointer;
    line-height: 146px;
    vertical-align: top;

    .el-icon-plus {
      font-size: 28px;
    }
  }

  .pmt {
    position: relative;
    width: 148px;
    height: 148px;
    box-sizing: border-box;
    background-color: #fbfdff;
    //border: 1px solid #c0ccda;
    border-radius: 2px;
    margin-bottom: 10px;

    //object-fit: cover;
    .deleteImg {
      position: absolute;
      top: 0;
      right: 0;
    }
  }

  .pmtShow:hover {
    border-color: #409eff;
  }
}
</style>
