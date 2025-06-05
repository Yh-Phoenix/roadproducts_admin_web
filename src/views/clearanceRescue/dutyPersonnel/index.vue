<!-- 值班人员列表 --> 
<template>
  <div class="duty_personnel">

    <div class="query_param">
      <el-form ref="formInline" :model="formInline">


        <el-row style="display: flex;">
          <el-form-item label="" prop="companyId">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择公司名称" @change="companyChange">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="" prop="orgId" label-width="10px">
            <el-cascader @change="deptChange" placeholder="请选择单位名称" v-model="formInline.orgId" popper-class="cascader"
              ref="cascader" :key="cascaderKey" :options="DWList"
              :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
          </el-form-item>

          <el-form-item label=" " prop="qzlxType" label-width="10px">
            <el-select v-model="formInline.qzlxType" clearable placeholder="请选择清障类型">
              <el-option v-for="item in qzlxTypeList" :key="item.id" :label="item.label" :value="item.id"></el-option>
            </el-select>
          </el-form-item>



          <el-form-item label="创建时间" prop="" label-width="90px">

            <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
              style="width: 191px;margin-right: 8px;" v-model="formInline.createBeginTime" type="datetime"
              placeholder="开始日期">
            </el-date-picker>
            <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
              style="width: 191px;margin-right: 8px;" v-model="formInline.createEndTime" type="datetime"
              placeholder="结束日期">
            </el-date-picker>

          </el-form-item>
        </el-row>



        <el-row style="display: flex;">



          <el-form-item label=" " prop="sectionId">
            <el-select v-model="formInline.sectionId" clearable placeholder="请选择路段及路线">
              <el-option v-for="(item, index) in roadList" :key="item.id + index" :label="item.roadDesc1"
                :value="item.id"></el-option>
            </el-select>
          </el-form-item>


          <el-col :span="5">
            <el-form-item label="桩号区间" prop="startLocationK" label-width="90px">
              <el-row>
                <el-col :span="12">
                  <el-input placeholder="公里" v-model="formInline.startLocationK">
                    <template slot="prepend">K</template>
                  </el-input>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="" prop="startLocationM">
                    <el-input placeholder="米" v-model="formInline.startLocationM">
                      <template slot="prepend">+</template>
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>

          <el-col :span="4" style="margin: 0 15px 0 5px;">
            <el-form-item label="至" prop="endLocationK" label-width="22px">
              <el-row>
                <el-col :span="12">
                  <el-input placeholder="公里" v-model="formInline.endLocationK">
                    <template slot="prepend">K</template>
                  </el-input>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="" prop="endLocationM">
                    <el-input placeholder="米" v-model="formInline.endLocationM">
                      <template slot="prepend">+</template>
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>

          <el-col :span="4">
            <el-button type="primary" @click="getData">查询</el-button>
            <el-button @click="resetForm('formInline')">重置</el-button>
          </el-col>

        </el-row>


      </el-form>
    </div>

    <vxe-grid stripe border resizable auto-resize max-height="730" :columns="columns" :data="table.datas">
      <template #clearanceTypeDesc="{ row }">
        <div class="qzlx_type" :class="'qzlx_type' + row.clearanceType">{{ row.clearanceTypeDesc }}</div>
      </template>

      <template #rescueVehicleList="{ row }">
        {{ row.rescueVehicleList.length > 0 ? row.rescueVehicleList.map(t => t.rescuedWreckerNumber).join(',') : '' }}
      </template>

      <template #operation="{ row }">
        <el-button type="text" @click="handleDetails(row)">查看</el-button>
        <el-button type="text" @click="handleProcessOrder(row)">处理工单</el-button>
      </template>


    </vxe-grid>


    <el-dialog class="process_orders_dialog" :visible.sync="processOrdersDialog" size="full"
      :width="processOrdersData.rescueType == 2 ? '40%' : '50%'" :title="'处理工单'" top="20vh">
      <el-form ref="form" :model="processOrdersData" :rules="rules" label-width="auto">

        <div class="section_title">{{ processOrdersData.section }}</div>

        <el-row>
          <div class="dialog_item">

            <div class="left_item">
              <div class="lable">
                <svg t="1710396584564" class="icon" viewBox="0 0 1024 1024" version="1.1"
                  xmlns="http://www.w3.org/2000/svg" p-id="2408" width="14" height="14">
                  <path
                    d="M512 254.5a27 27 0 0 0 27-27v-132a27 27 0 0 0-54 0v132a27 27 0 0 0 27 27zM641.2 289.08a27 27 0 0 0 36.88-9.88l66-114.28a27 27 0 1 0-46.77-27l-66 114.28a27 27 0 0 0 9.89 36.88zM896.83 290.68a27 27 0 0 0-36.88-9.88l-114.28 66a27 27 0 1 0 27 46.77l114.28-66a27 27 0 0 0 9.88-36.89zM345.92 279.2a27 27 0 0 0 46.77-27l-66-114.28a27 27 0 0 0-46.77 27zM251.34 393.54a27 27 0 1 0 27-46.77l-114.28-66a27 27 0 0 0-27 46.77zM790.75 754H745V554.85a231.22 231.22 0 0 0-68.29-164.58c-44.12-44.12-102.51-68.42-164.51-68.42a231.58 231.58 0 0 0-164.68 68.42C303.4 434.39 279 492.84 279 554.85V754h-45.75c-55.62 0-100.87 45.38-100.87 101s45.25 101 100.87 101h557.5c55.62 0 100.87-45.38 100.87-101s-45.25-101-100.87-101zM333 554.85c0-47.58 18.81-92.47 52.73-126.4a177.86 177.86 0 0 1 126.46-52.6c47.58 0 92.38 18.68 126.3 52.6A177.61 177.61 0 0 1 691 554.85V754H333zM790.75 902h-557.5a47 47 0 0 1 0-94h557.5a47 47 0 0 1 0 94z"
                    p-id="2409" fill="#999999"></path>
                </svg>
                <span>报警人：</span>
              </div>
              <div class="item_content">
                {{ processOrdersData.callPolice }} {{ processOrdersData.callPolice && processOrdersData.policePhone && '-'
                }}
                {{ processOrdersData.policePhone }}
              </div>
            </div>

            <div class="right_item">
              <div class="lable">
                故障车牌号：
              </div>
              <div class="item_content"
                v-if="processOrdersData.rescueVehicleList && processOrdersData.rescueVehicleList.length > 0">
                {{ processOrdersData.rescueVehicleList.map(t => t.rescuedWreckerNumber).join(',') }}
              </div>
            </div>

          </div>
        </el-row>

        <el-row>
          <el-form-item label="是否有可用资源：" prop="isAvailable">
            <el-radio v-model="processOrdersData.isAvailable" :label="true">是</el-radio>
            <el-radio v-model="processOrdersData.isAvailable" :label="false">否</el-radio>
          </el-form-item>
        </el-row>

        <el-row v-if="!processOrdersData.isAvailable">
          <el-col :span="12">
            <el-form-item class="waiting_time" label="预计等待时间：" prop="expectWaitTime">
              <el-input v-model="processOrdersData.expectWaitTime" placeholder="请输入预计等待时间"></el-input>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row v-if="!processOrdersData.isAvailable">
          <el-form-item label="情况说明：" prop="waitReason">
            <el-input type="textarea" :rows="2" v-model="processOrdersData.waitReason" placeholder="请输入情况说明"></el-input>
          </el-form-item>
        </el-row>

        <el-row v-if="processOrdersData.isAvailable">
          <el-form-item label="救援形式：" prop="rescueType">
            <el-radio v-model="processOrdersData.rescueType" label="1">自主救援</el-radio>
            <el-radio v-model="processOrdersData.rescueType" label="2">社会救援</el-radio>
          </el-form-item>
        </el-row>


        <el-row v-if="processOrdersData.isAvailable">
          <el-col :span="processOrdersData.rescueType == 2 ? 12 : 8">
            <el-form-item label="签发人员：" prop="signerId">
              <el-select v-model="processOrdersData.signerId" clearable placeholder="请选择签发人">
                <el-option v-for="item in qfrList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="processOrdersData.rescueType == 2 ? 12 : 8" v-if="processOrdersData.rescueType == 2">
            <el-form-item label="清障人员：" :prop="'clearanceResourceList.' + 0 + '.personnelIds'" :rules="{
              required: true,
              message: '清障人员不能为空',
              trigger: 'change',
            }">
              <el-select multiple ref="selectLabel" @change="personnelIdsChange($event, 0)"
                v-model="processOrdersData.clearanceResourceList[0].personnelIds" clearable placeholder="请选择清障人员">
                <el-option :disabled="item.disabled" v-for="item in qzryList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>


        </el-row>


        <el-row v-if="processOrdersData.rescueType == 2 && processOrdersData.isAvailable">
          <el-col :span="processOrdersData.rescueType == 2 ? 12 : 8">
            <el-form-item label="联系方式：" prop="thirdPartyOrgPhone">
              <el-input v-model="processOrdersData.thirdPartyOrgPhone" placeholder="请输入联系方式"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="processOrdersData.rescueType == 2 ? 12 : 8">
            <el-form-item label="清障机构：" prop="thirdPartyOrgName">
              <el-input v-model="processOrdersData.thirdPartyOrgName" placeholder="请输入清障机构"></el-input>

            </el-form-item>
          </el-col>


        </el-row>





        <div v-if="processOrdersData.isAvailable">
        <el-row  style="position: relative;"
          v-for="(t, i) in processOrdersData.clearanceResourceList" :key="i">

          <el-col :span="processOrdersData.rescueType == 2 ? 12 : 8">
            <el-form-item label="清障车辆：" :prop="'clearanceResourceList.' + i + '.clearanceVehicle'" :rules="{
              required: true,
              message: '清障车辆不能为空',
              trigger: 'change',
            }">
              <el-select v-if="processOrdersData.rescueType == 1" v-model="t.clearanceVehicle" :placeholder="'请选择'">
                <el-option v-for="(item, index) in cllist" :key="index" :label="item.vehicleNo"
                  :value="item.vehicleNo"></el-option>
              </el-select>
              <el-input v-if="processOrdersData.rescueType == 2" v-model="t.clearanceVehicle"
                placeholder="请输入清障车辆"></el-input>

            </el-form-item>
          </el-col>

          <el-col :span="2" v-if="processOrdersData.rescueType == 2">
            <div class="clearance_resource_list_btns2">
              <div class="btn" v-if="i == 0" @click="addClearanceResourceList">+</div>
              <div class="btn btn2" v-else @click="delClearanceResourceList(i)">-</div>
            </div>
          </el-col>

          <el-col :span="8" v-if="processOrdersData.rescueType == 1">
            <el-form-item label="清障司机：" :prop="'clearanceResourceList.' + i + '.clearanceDriverId'" :rules="{
              required: true,
              message: '清障司机不能为空',
              trigger: 'change',
            }">
              <el-select @change="clearanceDriverIdChange($event, i)" ref="selectLabel" v-model="t.clearanceDriverId"
                clearable placeholder="请选择清障司机">
                <el-option v-for="item in qzryList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8" v-if="processOrdersData.rescueType == 1">
            <el-form-item label="清障人员：" :prop="'clearanceResourceList.' + i + '.personnelIds'" :rules="{
              required: true,
              message: '清障人员不能为空',
              trigger: 'change',
            }">
              <el-select multiple ref="selectLabel" @change="personnelIdsChange($event, i)" v-model="t.personnelIds"
                clearable placeholder="请选择清障人员">
                <el-option :disabled="item.disabled" v-for="item in qzryList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <div class="clearance_resource_list_btns" v-if="processOrdersData.rescueType == 1">
            <div class="btn" v-if="i == 0" @click="addClearanceResourceList">+</div>
            <div class="btn btn2" v-else @click="delClearanceResourceList(i)">-</div>
          </div>


        </el-row>
      </div>

        <div class="dialog_footer" style="display: flex;justify-content: center;align-items: center;margin-top: 35px;">
          <el-button @click="processOrdersDialog = false">取 消</el-button>
          <el-button type="primary" @click="openCancelOrdersDialog">取消工单</el-button>
          <el-button type="primary" @click="submit">签 发</el-button>
        </div>


      </el-form>

    </el-dialog>

    <el-dialog class="process_orders_dialog" :visible.sync="cancelOrdersDialog" size="full" width="30%" :title="'取消工单'"
      top="20vh">

      <el-form ref="cancelOrders" :model="cancelOrdersData" label-width="auto">

        <el-row>
          <el-col :span="24">
            <el-form-item label="工单编号：" prop="">
              {{ cancelOrdersData.workNumber }}
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="情况说明：" prop="reason" :rules="{
              required: true,
              message: '情况说明不能为空',
              trigger: 'blur',
            }">
              <el-input type="textarea" :rows="4" v-model="cancelOrdersData.reason" placeholder="请输入情况说明"></el-input>
            </el-form-item>
          </el-col>

        </el-row>

      </el-form>

      <div class="dialog_footer" style="display: flex;justify-content: center;align-items: center;margin-top: 35px;">
        <el-button @click="cancelOrdersDialog = false">取 消</el-button>
        <el-button type="primary" @click="cancelOrders">确 定</el-button>
      </div>

    </el-dialog>

    <el-dialog class="process_orders_dialog" :visible.sync="detailsDialog" size="full" width="40%" :title="'工单详情页'"
      top="20vh">

      <el-form ref="detailsDialog" :model="detailsDialogData" label-width="auto">

        <div class="details_dialog_head">
          <img src="../../../assets/icons/wendang.jpg" alt="">
          <div class="work_order_num">
            工单编号：{{ detailsDialogData.workNumber }}
          </div>

          <div class="status_text" :class="'status_text' + detailsDialogData.status">
            {{ detailsDialogData.statusName }}
          </div>
        </div>


        <div class="info">

          <div class="work_info">
            <div class="item">
              信息来源：{{ detailsDialogData.sourceValue }}
            </div>
            <div class="item">
              单位名称：{{ detailsDialogData.company }}
            </div>
            <div class="item">
              创建时间：{{ detailsDialogData.createTime }}
            </div>
          </div>

          <div class="details_info">
            <el-row style="margin-bottom: 15px;">
              <el-col :span="10">
                <span style="color:#999;"> 清障位置：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.section }} K{{ detailsDialogData.locationKm }}+{{ detailsDialogData.locationM }}
                </span>
              </el-col>

              <el-col :span="10">
                <span style="color: #999;">
                  清障类型：
                </span>
                <span
                  style="font-size: 12px; display: inline-block; text-align: center;color: #eee; transform: skew(-20deg);background-color: #222;padding: 0px 8px;">
                  {{ detailsDialogData.clearanceTypeDesc }}
                </span>
              </el-col>
            </el-row>



            <el-row style="margin-bottom: 15px;">
              <el-col :span="10">
                <span style="color:#999;"> 报警人信息：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.callPolice }}-{{ detailsDialogData.policePhone }}
                </span>
              </el-col>
              <el-col :span="10" v-if="detailsDialogData.status != 0">
                <span style="color:#999;"> 预计等待时间：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.expectWaitTime }}
                </span>
              </el-col>

              <el-col :span="10" v-else>
                <span style="color:#999;"> 清障形式：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.rescueTypeDesc }}
                </span>
              </el-col>

            </el-row>

            <el-row style="margin-bottom: 15px;"
              v-if="detailsDialogData.status == 0 && detailsDialogData.rescueType == 1">
              <el-col :span="10">
                <span style="color:#999;"> 清障机构：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.thirdPartyOrgName }}
                </span>
              </el-col>

              <el-col :span="10">
                <span style="color:#999;"> 联系方式：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.thirdPartyOrgPhone }}
                </span>
              </el-col>

            </el-row>




            <el-row v-if="detailsDialogData.status == 0">

              <!-- <el-row style="margin-bottom: 15px;" v-for="t in 3" :key="t">
                <el-col :span="10">
                  <span style="color:#999;"> 清障人员：</span>
                  <span style="color:#111;">
                   张三
                  </span>
                </el-col>

                <el-col :span="10">
                  <span style="color:#999;"> 清障车号：</span>
                  <span style="background: #F2F2FD;border-radius: 2px 2px 2px 2px;color: #2F7EF5;padding: 3px 6px;">
                    张三
                  </span>
                </el-col>

                <el-col :span="4" style="margin-top: 10px;" v-if="detailsDialogData.rescueType == 1">
                  <span style="color:#999;"> 清障司机：</span>
                  <span style="color:#111;">
                    张三
                  </span>
                </el-col>

              </el-row> -->

              <el-row style="margin-bottom: 15px;" v-for=" t  in  detailsDialogData.clearanceVehicleList " :key="t.id">
                <el-col :span="10">
                  <span style="color:#999;"> 清障人员：</span>
                  <span style="color:#111;">
                    {{ t.clearancePersonList.length > 0 ? t.clearancePersonList.map(p => p.name).join(',') : '' }}
                  </span>
                </el-col>

                <el-col :span="10">
                  <span style="color:#999;"> 清障车号：</span>
                  <span style="background: #F2F2FD;border-radius: 2px 2px 2px 2px;color: #2F7EF5;padding: 3px 6px;">
                    {{ t.licensePlate }}
                  </span>
                </el-col>

                <el-col :span="4" style="margin-top: 10px;" v-if="detailsDialogData.rescueType == 1">
                  <span style="color:#999;"> 清障司机：</span>
                  <span style="color:#111;">
                    {{ t.driverName }}
                  </span>
                </el-col>

              </el-row>
            </el-row>

            <el-row style="margin-bottom: 15px;" v-if="detailsDialogData.status == 11">
              <el-col :span="10">
                <span style="color:#999;"> 情况说明：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.waitReason }}
                </span>
              </el-col>

            </el-row>

            <el-row style="margin-bottom: 15px;">
              <el-col :span="10">
                <span style="color:#999;"> 事件描述：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.note }}
                </span>
              </el-col>

            </el-row>

            <el-row style="margin-bottom: 15px;" v-if="detailsDialogData.status == 8">
              <el-col :span="10">
                <span style="color:#999;"> 取消原因：</span>
                <span style="color:#111;">
                  {{ detailsDialogData.cancelReason }}
                </span>
              </el-col>

            </el-row>


          </div>


          <div class="rescue_Vehicle_info">

            <div class="title">
              被救援车辆信息
            </div>

            <el-row style="margin: 15px 0; " v-for=" item  in  detailsDialogData.rescueVehicleList " :key="item.id">
              <el-col :span="10">
                <span style="color:#999;"> 被救援人员姓名：</span>
                <span style="color:#111;">
                  {{ item.rescuedName }}
                </span>
              </el-col>
              <el-col :span="10">
                <span style="color:#999;"> 被救援人员电话：</span>
                <span style="color:#111;">
                  {{ item.rescuedPhone }}
                </span>
              </el-col>
              <el-col :span="10" style="margin-top: 10px;">
                <span style="color:#999;"> 被救援车牌号：</span>
                <span style="background: #F2F2FD;border-radius: 2px 2px 2px 2px;color: #2F7EF5;padding: 3px 6px;">
                  {{ item.rescuedWreckerNumber }}
                </span>
              </el-col>

            </el-row>


          </div>

        </div>


      </el-form>



      <div class="dialog_footer" style="display: flex;justify-content: center;align-items: center;margin-top: 35px;">
        <el-button @click="detailsDialog = false">关闭</el-button>
      </div>

    </el-dialog>


  </div>
</template>

<script>
import { workOrderList, availableResource, workOrderCancel } from '@/api/dutyPersonnel'
import { getUserList, noFilterPersonnelVehicles, getDeptListByUser, getDepartmentTree, getMainRoadInfoList } from "@/api/common.js";

export default {

  watch: {
    'processOrdersData.rescueType': {
      handler(newVal, oldVal) {


        // 监听救援形式的切换 把旧的数据清空
        this.processOrdersData.clearanceResourceList = [
          {
            clearanceVehicle: undefined,//清障车辆
            clearanceDriverId: undefined,//清障司机用户id
            clearanceDriver: undefined,//清障司机
            personnelIds: [],//清障人员
            //清障人员集合
            clearancePersonList: {
              userId: undefined,
              name: undefined,
              phone: undefined,
            },
          }
        ]

        this.qzryList.map(t => {
          t.disabled = false
        })


      },
      deep: true
    },

    'processOrdersData.isAvailable': {
      handler(newVal, oldVal) {


        // 监听是否有可用资源的切换 把旧的数据清空
        this.processOrdersData.clearanceResourceList = [
          {
            clearanceVehicle: undefined,//清障车辆
            clearanceDriverId: undefined,//清障司机用户id
            clearanceDriver: undefined,//清障司机
            personnelIds: [],//清障人员
            //清障人员集合
            clearancePersonList: {
              userId: undefined,
              name: undefined,
              phone: undefined,
            },
          }
        ]
        this.processOrdersData.signerId = undefined
        this.processOrdersData.thirdPartyOrgPhone = undefined
        this.processOrdersData.thirdPartyOrgName = undefined
        this.processOrdersData.expectWaitTime = ''
        this.processOrdersData.waitReason = ''
        this.processOrdersData.rescueType = '1'


        this.qzryList.map(t => {
          t.disabled = false
        })


      },
      deep: true
    }
  },

  data() {
    return {
      // 表格配置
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

      columns: [
        {
          title: "公司名称",
          field: "company",
          align: "center",
          width: 200,
        },
        {
          title: "部门名称",
          field: "orgDesc",
          align: "center",
          width: 200,
        },
        {
          title: "清障类型",
          slots: { default: 'clearanceTypeDesc' },
          // field: "clearanceTypeDesc",
          align: "center",
          width: 130,
        },
        {
          title: "路线+路段",
          field: "section",
          align: "center",
        },
        {
          title: "被救援车辆信息",
          slots: { default: 'rescueVehicleList' },
          // field: "wreckerNumber",
          align: "center",
        },
        {
          title: "事件描述",
          field: "note",
          align: "center",
        },
        {
          title: "创建时间",
          field: "createTime",
          align: "center",
          width: 150,
        },
        {
          title: "操作",
          slots: { default: 'operation' },
          align: "center",
          width: 160,
        },
      ],


      // 清障类型选择列表
      qzlxTypeList: [
        {
          label: '未选择类型',
          id: 0,
        },
        {
          label: '事故',
          id: 1,
        },
        {
          label: '故障',
          id: 2,
        },
        {
          label: '其他',
          id: 3,
        },
      ],
      //路线路段集合
      roadList: [],
      depList: [],
      DWList: [],
      cascaderKey: 0,
      formInline: {
        companyId: undefined,
        orgId: undefined,
        qzlxType: undefined,
        createBeginTime: undefined,
        createEndTime: undefined,
        sectionId: undefined,
      },

      // 签发人列表
      qfrList: [],
      // 清障人员列表
      qzryList: [],
      // 清障车牌
      cllist: [],

      // 处理工单弹窗
      processOrdersDialog: false,
      // 处理工单弹窗绑定的数据
      processOrdersData: {
        // 工单id
        id: undefined,
        // 路段
        section: undefined,
        // 签发人员
        signerId: undefined,
        // 清障车号
        wreckerNumber: undefined,
        // 是否有可用资源
        isAvailable: true,
        // 救援形式
        rescueType: '1',
        // 等待时间
        expectWaitTime: '',
        // 等待原因
        waitReason: '',
        // 社会清障机构电话
        thirdPartyOrgPhone: undefined,
        // 社会清障机构名称
        thirdPartyOrgName: undefined,

        // 清障人员和车辆信息
        clearanceResourceList: [
          {
            clearanceVehicle: undefined,//清障车辆
            clearanceDriverId: undefined,//清障司机用户id
            clearanceDriver: undefined,//清障司机
            personnelIds: [],//清障人员
            //清障人员集合
            clearancePersonList: {
              userId: undefined,
              name: undefined,
              phone: undefined,
            },
          }
        ],

        orgId: undefined,
        companyId: undefined,
        // 报警人
        callPolice: undefined,
        policePhone: undefined,
        wreckerNumber: undefined,
      },
      // 已选择清障人员列表
      personnelIdsList: [],

      // 弹窗显示
      isShow: false,


      // 取消工单的弹窗
      cancelOrdersDialog: false,
      // 取消工单弹窗的绑定数据
      cancelOrdersData: {
        id: undefined,
        reason: undefined,
        workNumber: undefined
      },

      // 工单详情的弹窗
      detailsDialog: false,

      // 工单详情弹窗的绑定数据
      detailsDialogData: {},

      // 表单校验
      rules: {
        isAvailable: [
          { required: true, message: "请选择是否有可用资源", trigger: "change" }
        ],
        rescueType: [
          { required: true, message: "请选择救援形式", trigger: "change" }
        ],

        signerId: [
          { required: true, message: "请选择签发人员", trigger: "change" }
        ],

        clearanceResourceList: {
          clearanceVehicle: [{ required: true, message: '请选择清障车辆', trigger: 'blur' }],
          clearanceDriverId: [{ required: true, message: '请选择清障司机', trigger: 'blur' }],
        },
        thirdPartyOrgPhone: [
          { required: true, message: "请输入联系方式", trigger: "blur" }
        ],
        thirdPartyOrgName: [
          { required: true, message: "请输入清障机构", trigger: "blur" }
        ],
        expectWaitTime: [
          { required: true, message: "请输入联系方式", trigger: "blur" }
        ],



      }

    };
  },

  mounted() {
    this.getData()
    this.getDptData()
  },

  methods: {

    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.depList = []
      this.roadList = []
      this.getData()
    },

    // 部门改变
    deptChange(e) {
      if (e) {
        getMainRoadInfoList({ orgId: e }).then(res => {
          this.roadList = res.rows
        })
      }


      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }
    },

    // 公司选择
    async companyChange(e) {
      if (!e) {
        this.formInline.companyId = undefined
        this.formInline.orgId = undefined
        this.DWList = []
        return
      }
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
    },



    // 获取公司列表
    async getDptData() {
      const res = await getDeptListByUser();
      this.depList = res.data;
    },

    openCancelOrdersDialog() {
      this.processOrdersDialog = false
      this.cancelOrdersDialog = true
      this.cancelOrdersData.reason = undefined
    },

    cancelOrders() {
      let param = {
        ...this.cancelOrdersData
      }
      delete param.workNumber
      console.log(param);
      workOrderCancel(param).then(res => {
        if (res.code == 200) {
          this.$message.success('取消成功')
          this.cancelOrdersDialog = false
          this.getData()

        }
      })
    },

    // 清障司机下拉改变
    clearanceDriverIdChange(e, index) {
      if (e) {
        this.qzryList.map(t => {
          if (t.userId == e) {
            this.processOrdersData.clearanceResourceList[index].clearanceDriver = t.nickName
          }
        })
      }
    },

    // 清障人员下拉改变
    personnelIdsChange(e, index) {
      // 先置空 再赋值
      this.processOrdersData.clearanceResourceList[index].clearancePersonList = []
      if (e) {
        this.qzryList.map(t => {
          // 先全部放开可选 然后在下面限制
          t.disabled = false
          if (e.includes(t.userId)) {
            let obj = {
              userId: t.userId,
              name: t.nickName,
              phone: t.phonenumber
            }
            this.processOrdersData.clearanceResourceList[index].clearancePersonList.push(obj)


          }
        })

        // 通过每个clearanceResourceList里的personnelIds去判断哪些已经有了 如果有了就限制不可选
        this.processOrdersData.clearanceResourceList.map(t => {
          t.personnelIds.map(item => {
            let index = this.qzryList.findIndex(q => q.userId == item)
            if (index != -1) {
              this.qzryList[index].disabled = true
            }
          })
        })


      }
    },

    // 签发工单
    submit() {
      this.$refs["form"].validate(valid => {
        if (valid) {

          let param = { ...this.processOrdersData }
          // 删除没必要的传参
          delete param.orgId
          delete param.companyId
          delete param.policePhone
          delete param.wreckerNumber
          delete param.section
          delete param.callPolice
          param.clearanceResourceList.map(t => {
            delete t.personnelIds
          })

          // 如果是社会救援 除了清障车号不同 其他的都与第一个数据相同
          if (this.processOrdersData.rescueType == 2) {
            this.processOrdersData.clearanceResourceList.map(t => {
              t.clearancePersonList = this.processOrdersData.clearanceResourceList[0].clearancePersonList
            })
          }

          // console.log(param);

          availableResource(param).then(res => {
            if (res.code == 200) {
              this.$message.success('签发成功')
              this.processOrdersDialog = false
              this.getData()
              this.reset()
            }
          })

        }
      })
    },

    // 删除数据
    delClearanceResourceList(index) {
      this.processOrdersData.clearanceResourceList = this.processOrdersData.clearanceResourceList.filter((t, i) => i != index)
    },

    // 添加数据
    addClearanceResourceList() {

      this.processOrdersData.clearanceResourceList.push({
        clearanceVehicle: undefined,//清障车辆
        clearanceDriverId: undefined,//清障司机用户id
        clearanceDriver: undefined,//清障司机
        personnelIds: [],//清障人员
        //清障人员集合
        clearancePersonList: {
          userId: undefined,
          name: undefined,
          phone: undefined,
        },
      })
    },

    // 重置
    reset() {
      this.processOrdersData = {
        // 工单id
        id: undefined,
        // 签发人员
        signerId: undefined,
        // 路段
        section: undefined,
        // 报警人
        callPolice: undefined,
        // 清障车号
        wreckerNumber: undefined,
        // 是否有可用资源
        isAvailable: true,
        // 救援形式
        rescueType: '1',
        // 等待时间
        expectWaitTime: '',
        // 等待原因
        waitReason: '',
        // 社会清障机构电话
        thirdPartyOrgPhone: undefined,
        // 社会清障机构名称
        thirdPartyOrgName: undefined,

        // 清障人员和车辆信息
        clearanceResourceList: [
          {
            clearanceVehicle: undefined,//清障车辆
            clearanceDriverId: undefined,//清障司机用户id
            clearanceDriver: undefined,//清障司机
            personnelIds: [],//清障人员
            //清障人员集合
            clearancePersonList: {
              userId: undefined,
              name: undefined,
              phone: undefined,
            },
          }
        ],

        orgId: undefined,
        companyId: undefined,
        callPolice: undefined,
        policePhone: undefined,
        wreckerNumber: undefined,
      }
    },

    // 获取签发人 清障人员 清障司机列表
    async getList() {
      const user = this.$store.getters.userInfo;

      // 签发人列表请求
      const { rows } = await getUserList({
        pageNum: 1,
        pageSize: 100,
        secondDeptId: user.dept.deptId,
        isFilter: false
      });
      this.qfrList = rows

      // 清障人员列表获取
      const res2 = await noFilterPersonnelVehicles(this.processOrdersData.orgId);
      this.qzryList = res2?.data.users.map(t => {
        // 设置不可选属性
        t.disabled = false
        return t
      })
      this.cllist = res2?.data.vehicles.filter(t => t.vehicleNo);
    },

    // 处理工单
    handleProcessOrder(data) {
      this.reset()

      // 从列表拿的数据赋值给弹窗用
      for (const key in this.processOrdersData) {
        // 判断列表数据某个值是否有 如果没有就不需要赋值  且这个key在弹窗数据里要有
        if (data[key] && key in this.processOrdersData) {
          this.processOrdersData[key] = data[key]
        }
      }
      this.processOrdersData.rescueVehicleList = data.rescueVehicleList
      this.cancelOrdersData.workNumber = data.workNumber
      this.cancelOrdersData.id = data.id
      this.getList()
      this.processOrdersDialog = true

    },

    handleDetails(data) {

      this.detailsDialogData = data
      this.detailsDialog = true


    },

    async getData() {
      let data = await workOrderList(this.formInline)

      let obj = {
        "sourceBusinessId": "9a3c3de958bf4ac585430361d110f7bb",
        "sourceId": 1,
        "incomingCallDate": "2024-03-14 16:25",
        "callPolice": "测试报警人",
        "clearanceType": "3",
        "clearanceTypeDesc": '其他',
        "policePhone": "17302531429",
        "note": "测试事件描述",
        "record": "注意携带千斤顶设备",
        "roadSectionType": 1,
        "sectionId": "1",
        "section": "G5京昆高速罗祁段",
        "interflowDesc": "21",
        "linkDesc": "",
        "rampCode": "C",
        "direction": "测试方向",
        "locationKm": 20,
        "locationM": 0,
        "status": 11,
        "statusName": '测试',
        "rescueList": [
          {
            "orgId": 10004,
            "orgDesc": "一中队"
          }
        ],
        "rescueVehicleList": [
          {
            "rescuedName": "测试",
            "rescuedPhone": "17302531429",
            "qzLx": "",
            "vehicleType": 1,
            "rescuedWreckerNumber": "苏A9221"
          }
        ]
      }
      // data.rows.push(obj)

      // data.rows.map(t => {
      //   t.routeSection = t.section + '+' + t.direction
      // })
      this.table.datas = data.rows
      // console.log(this.table.datas);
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
</style>

<style lang="scss" scoped>
.process_orders_dialog ::v-deep .el-dialog__body {
  padding: 15px 35px;
  border-top: 1px solid #ccc;
  box-sizing: border-box;
}

.process_orders_dialog ::v-deep .el-form-item {
  margin-bottom: 15px;


}

.process_orders_dialog ::v-deep .el-form-item__label-wrap {
  margin-left: 10px !important;
}

.process_orders_dialog ::v-deep .el-form-item__content {
  margin-left: 102px !important;
}

.process_orders_dialog ::v-deep .waiting_time .el-form-item__content {
  margin-left: 134px !important;
  position: relative;

  &::after {
    display: inline-block;
    content: '分钟';
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
  }

}



.process_orders_dialog {

  .section_title {
    font-family: Source Han Sans, Source Han Sans;
    font-weight: 800;
    font-size: 18px;
    color: #333333;
    line-height: 22px;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }

  .dialog_item {
    display: flex;
    padding: 15px 0;
    border-bottom: 1px solid #bbb;

    .left_item,
    .right_item {
      display: flex;
      align-items: center;
      color: #666666;
      min-width: 20%;

      .lable {
        display: flex;
        align-items: center;
        font-size: 14px;

        svg {
          margin-right: 4px;
        }
      }
    }

    .right_item {
      margin-left: 20px;

      .item_content {
        padding: 4px 8px;
        color: #2f7ef5;
        background: #F2F2FD;
        border-radius: 2px 2px 2px 2px;
      }
    }

  }

  .clearance_resource_list_btns {
    position: absolute;
    top: 50%;
    right: -25px;
    transform: translateY(-80%);

    .btn {
      width: 16px;
      height: 16px;
      line-height: 16px;
      border-radius: 50%;
      color: #fff;
      font-weight: bold;
      background-color: #2f7ef5;
      cursor: pointer;
      box-sizing: border-box;
      text-align: center;

      &.btn2 {
        background-color: #d01d1d;
      }
    }
  }

  .clearance_resource_list_btns2 {
    width: 100%;
    height: 36px;
    display: flex;
    align-items: center;
    padding-left: 5px;

    .btn {
      width: 16px;
      height: 16px;
      line-height: 16px;
      border-radius: 50%;
      color: #fff;
      font-weight: bold;
      background-color: #2f7ef5;
      cursor: pointer;
      box-sizing: border-box;
      text-align: center;

      &.btn2 {
        background-color: #d01d1d;
      }
    }
  }


  .details_dialog_head {
    display: flex;
    align-items: center;
    font-size: 16px;
    font-weight: 700;
    color: #333333;

    img {
      width: 18px;
      height: 18px;
    }

    .status_text {
      font-family: Source Han Sans, Source Han Sans;
      font-weight: 400;
      font-size: 14px;
      color: #FFFFFF;
      line-height: 22px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      background: #2F7EF5;
      border-radius: 255px 255px 255px 255px;
      padding: 2px 8px;
      margin-left: 15px;

      // 已取消
      &.status_text8 {
        background: #D0D0D0;
      }


      // 待信息中心确认
      &.status_text11 {
        background: #F7BD49;
      }

    }


  }

  .info {

    width: 94%;
    margin: 0 auto;

    .work_info {
      display: flex;
      margin: 10px 0;

      .item {

        &:nth-child(2) {
          padding: 0 13px;
          margin: 0 13px;
          // border: 2px solid #ccc;
          // border-top: transparent;
          // border-bottom: transparent;
          box-sizing: border-box;
          position: relative;

          &::after {
            display: inline-block;
            content: '';
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-40%);
            width: 2px;
            background-color: #888;
            height: 80%;
          }

          &::before {
            display: inline-block;
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-40%);
            width: 2px;
            background-color: #888;
            height: 80%;
          }

        }
      }
    }

    .details_info {
      padding-top: 10px;
      border-top: 1px solid #ccc;
    }

    .rescue_Vehicle_info {
      .title {
        color: #000;
        font-weight: bold;
        position: relative;

        &::before {
          display: inline-block;
          position: absolute;
          content: '';
          left: -7px;
          top: 50%;
          transform: translateY(-42%);
          height: 65%;
          width: 4px;
          background-color: #2F7EF5;
        }
      }
    }
  }

}

.duty_personnel {

  padding: 15px;

  .qzlx_type {
    color: #fff;
    border-radius: 255px 255px 255px 255px;
    padding: 4px 12px;
    display: inline-block;

    &.qzlx_typenull {
      background-color: #66b1ff;
    }

    &.qzlx_type1 {
      background-color: #d01d1d;
    }

    &.qzlx_type2 {
      background-color: #ff7d00;
    }

    &.qzlx_type3 {
      background-color: #67c23a;
    }

  }

}
</style>