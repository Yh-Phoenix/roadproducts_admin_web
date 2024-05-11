<!-- 赔补偿上报 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <el-form :model="ruleForm" :rules="rules" :inline="true" ref="ruleForm" label-width="120px" class="demo-ruleForm">
        <div class="title">案件编号</div>
        <el-divider></el-divider>
        <el-form-item label="案件编号" prop="caseNumber">
          <el-input class="w_w" v-model="ruleForm.caseNumber" placeholder="请输入"></el-input>
        </el-form-item>
        <!--  当事人基本信息   -->
        <div class="title">当事人基本信息</div>
        <el-divider></el-divider>
        <el-form-item label="姓名" prop="companyDesc">
          <el-input class="w_w" v-model="ruleForm.dsrList.name" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="orgDesc">
          <el-select class="w_w" v-model="ruleForm.dsrList.gender" placeholder="请选择">
            <el-option v-for="(item, index) in genderList" :key="index" :label="item.label"
                       :value="item.label"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年龄" prop="reporter">
          <el-input class="w_w" v-model="ruleForm.dsrList.age" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="身份证号" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.idNumber" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="地址" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.address" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="电话" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.phone" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="车牌" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.carPlate" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="车型" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.carModel" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="职业" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.occupation" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="车辆所在地" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.ext1" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="应付金额" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.ext2" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="实付金额" prop="businessId">
          <el-input class="w_w" v-model="ruleForm.dsrList.ext3" placeholder="请输入"></el-input>
        </el-form-item>


        <!--   公路赔偿案件立案审核表 -->
        <div class="title">公路赔偿案件立案审核表</div>
        <el-divider></el-divider>
        <el-form-item label="案件来源" prop="sjspb.caseSource">
          <el-input class="w_w" v-model="ruleForm.sjspb.caseSource" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="受案时间" prop="sjspb.saDate">
        <el-date-picker
          v-model="ruleForm.sjspb.saDate"
          type="date"
          placeholder="选择日期">
        </el-date-picker>
        </el-form-item>

        <!--        高速公路路产赔偿协议-->
        <div class="title">高速公路路产赔偿协议</div>
        <el-divider></el-divider>
        <el-form-item label="办理单位名称" prop="pcxy.handlingUnit">
          <el-input class="w_w" v-model="ruleForm.pcxy.handlingUnit" placeholder="请输入"></el-input>
        </el-form-item>


        <!--   公路配补偿案件现场勘验报告     -->
        <div class="title">公路配补偿案件现场勘验报告</div>
        <el-divider></el-divider>
        <el-form-item label="初次或补充勘查" prop="kybg.count">
          <el-input class="w_w" v-model="ruleForm.kybg.count" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="发案时间" prop="kybg.faTime">
          <el-date-picker
            v-model="ruleForm.kybg.faTime"
            type="datetime"
            placeholder="选择日期时间"
            align="right"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="报案单位" prop="kybg.baUnitList">
          <el-select v-model="ruleForm.kybg.baUnitList" multiple placeholder="请选择">
            <el-option
              v-for="item in reportList"
              :key="item.deptName"
              :label="item.deptName"
              :value="item.deptName">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="报案人" prop="kybg.baPerson">
          <el-input class="w_w" v-model="ruleForm.kybg.baPerson" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="报案时间" prop="kybg.baTime">
          <el-date-picker
            v-model="ruleForm.kybg.baTime"
            type="datetime"
            placeholder="选择日期时间"
            align="right"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="达到现场时间" prop="kybg.ddTime">
          <el-date-picker
            v-model="ruleForm.kybg.ddTime"
            type="datetime"
            placeholder="选择日期时间"
            align="right"
            >
          </el-date-picker>
        </el-form-item>
        <div style="margin:0 20px;">
          <div class="title-second">保护现场人员</div>
          <el-divider></el-divider>
          <el-row style="margin: 0 20px 20px 0; text-align: right">
            <el-button type="primary" @click="addOne(1)">新增清单</el-button>
          </el-row>
          <div v-for="(item,index) in ruleForm.kybg.bhPersonList" :key="index">
          <el-form-item label="姓名" prop="companyDesc">
            <el-input class="w_w" v-model="item.name" placeholder="请输入"></el-input>
          </el-form-item>
<!--          <el-form-item label="性别" prop="orgDesc">-->
<!--            <el-select class="w_w" v-model="item.gender" placeholder="请选择">-->
<!--              <el-option v-for="(item, index) in genderList" :key="index" :label="item.label"-->
<!--                         :value="item.label"></el-option>-->
<!--            </el-select>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="年龄" prop="reporter">-->
<!--            <el-input class="w_w" v-model="item.age" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="身份证号" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.idNumber" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
          <el-form-item label="地址" prop="businessId">
            <el-input class="w_w" v-model="item.address" placeholder="请输入"></el-input>
          </el-form-item>
<!--          <el-form-item label="电话" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.phone" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="车牌" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.carPlate" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="车型" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.carModel" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
          <el-form-item label="职业" prop="businessId">
            <el-input class="w_w" v-model="item.occupation" placeholder="请输入"></el-input>
          </el-form-item>
<!--          <el-form-item label="车辆所在地" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext1" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="应付金额" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext2" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="实付金额" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext3" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
            <el-row style="margin: 0 20px 20px 0; text-align: right">
              <el-button v-if="index != 0" @click.prevent="removeDomain(1,index)" class="deleteBtn">删除</el-button>
            </el-row>
          <el-divider></el-divider>
          </div>
        </div>
        <el-form-item label="变动记录" prop="kybg.changeRecord">
          <el-input class="w_w" v-model="ruleForm.kybg.changeRecord" placeholder="请输入"></el-input>
        </el-form-item>
        <div style="margin:0 20px;">
          <div class="title-second">现场勘验组成人员</div>
          <el-divider></el-divider>
          <el-row style="margin: 0 20px 20px 0; text-align: right">
            <el-button type="primary" @click="addOne(2)">新增清单</el-button>
          </el-row>
          <div v-for="(item,index) in ruleForm.kybg.kyPersonList" :key="index">
          <el-form-item label="姓名" prop="companyDesc">
            <el-input class="w_w" v-model="item.name" placeholder="请输入"></el-input>
          </el-form-item>
          <el-form-item label="职业" prop="businessId">
            <el-input class="w_w" v-model="item.occupation" placeholder="请输入"></el-input>
          </el-form-item>
              <el-form-item label="分工" :prop="'kybg.kyPersonList.'+index+'.divideWork'" :rules="rules.divideWork">
              <el-input class="w_w" v-model="item.divideWork" placeholder="请输入"></el-input>
            </el-form-item>
<!--          <el-form-item label="车辆所在地" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext1" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="应付金额" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext2" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="实付金额" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext3" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
            <el-row style="margin: 0 20px 20px 0; text-align: right">
              <el-button v-if="index != 0" @click.prevent="removeDomain(2,index)" class="deleteBtn">删除</el-button>
            </el-row>
          <el-divider></el-divider>
          </div>
        </div>
        <el-form-item label="现场勘验开始时间" prop="kybg.kyStartTime">
          <el-date-picker
            v-model="ruleForm.kybg.kyStartTime"
            type="datetime"
            placeholder="选择日期时间"
            align="right"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="现场勘验结束时间" prop="kybg.kyEndTime">
          <el-date-picker
            v-model="ruleForm.kybg.kyEndTime"
            type="datetime"
            placeholder="选择日期时间"
            align="right"
          >
          </el-date-picker>
        </el-form-item>
        <div style="margin:0 20px;">
          <div class="title-second">见证人</div>
          <el-divider></el-divider>
          <el-row style="margin: 0 20px 20px 0; text-align: right">
            <el-button type="primary" @click="addOne(3)">新增清单</el-button>
          </el-row>
          <div v-for="(item,index) in ruleForm.kybg.jzPersonList" :key="index">
          <el-form-item label="姓名" prop="companyDesc">
            <el-input class="w_w" v-model="item.name" placeholder="请输入"></el-input>
          </el-form-item>
          <el-form-item label="性别" prop="orgDesc">
            <el-select class="w_w" v-model="item.gender" placeholder="请选择">
              <el-option v-for="(item, index) in genderList" :key="index" :label="item.label"
                         :value="item.label"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="年龄" prop="reporter">
            <el-input class="w_w" v-model="item.age" placeholder="请输入"></el-input>
          </el-form-item>
          <el-form-item label="所在单位及职业" :prop="'kybg.jzPersonList.'+index+'.occupation'" :rules="rules.occupation">
            <el-input class="w_w" v-model="item.occupation" placeholder="请输入"></el-input>
          </el-form-item>
<!--          <el-form-item label="车辆所在地" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext1" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="应付金额" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext2" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
<!--          <el-form-item label="实付金额" prop="businessId">-->
<!--            <el-input class="w_w" v-model="item.ext3" placeholder="请输入"></el-input>-->
<!--          </el-form-item>-->
            <el-row style="margin: 0 20px 20px 0; text-align: right">
              <el-button v-if="index != 0" @click.prevent="removeDomain(3,index)" class="deleteBtn">删除</el-button>
            </el-row>
          <el-divider></el-divider>
          </div>
        </div>


        <!--   现场勘察平面图     -->
        <div class="title">现场勘察平面图</div>
        <el-divider></el-divider>
        <el-form-item label="勘查图附件id" prop="kcpmt.attachId">
          <el-input class="w_w" v-model="ruleForm.kcpmt.attachId" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="勘查单位" prop="kcpmt.unit">
          <el-input class="w_w" v-model="ruleForm.kcpmt.unit" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="勘查人员" prop="kcpmt.person">
          <el-input class="w_w" v-model="ruleForm.kcpmt.person" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="被勘查人员" prop="kcpmt.bPerson">
          <el-input class="w_w" v-model="ruleForm.kcpmt.bPerson" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="勘查日期" prop="kcpmt.date">
          <el-date-picker
            v-model="ruleForm.kcpmt.date"
            type="datetime"
            placeholder="选择日期时间"
            align="right"
          >
          </el-date-picker>
        </el-form-item>

        <!-- 公路赔（补）偿案件勘验检查笔录<  -->
        <div class="title">公路赔（补）偿案件勘验检查笔录</div>
        <el-divider></el-divider>
        <el-form-item label="天气" prop="kyjcbl.weather">
          <el-input class="w_w" v-model="ruleForm.kyjcbl.weather" placeholder="请输入"></el-input>
        </el-form-item>
        <div style="margin:0 20px;">
          <div class="title-second">勘察人</div>
          <el-divider></el-divider>
          <el-row style="margin: 0 20px 20px 0; text-align: right">
            <el-button type="primary" @click="addOne(4)">新增清单</el-button>
          </el-row>
          <div v-for="(item,index) in ruleForm.kyjcbl.kcrList" :key="index">
            <el-form-item label="姓名">
              <el-input class="w_w" v-model="item.name" placeholder="请输入"></el-input>
            </el-form-item>
            <el-form-item label="所在单位及职业">
              <el-input class="w_w" v-model="item.occupation" placeholder="请输入"></el-input>
            </el-form-item>
            <el-row style="margin: 0 20px 20px 0; text-align: right">
              <el-button v-if="index != 0" @click.prevent="removeDomain(4,index)" class="deleteBtn">删除</el-button>
            </el-row>
            <el-divider></el-divider>
          </div>
        </div>

        <el-form-item label="被邀请人姓名" prop="kyjcbl.byqrName">
          <el-input class="w_w" v-model="ruleForm.kyjcbl.byqrName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="被邀请人职业" prop="kyjcbl.byqrOccupation">
          <el-input class="w_w" v-model="ruleForm.kyjcbl.byqrOccupation" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="记录人姓名" prop="kyjcbl.jlrName">
          <el-input class="w_w" v-model="ruleForm.kyjcbl.jlrName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="记录人职业" prop="kyjcbl.jlrOccupation">
          <el-input class="w_w" v-model="ruleForm.kyjcbl.jlrOccupation" placeholder="请输入"></el-input>
        </el-form-item>

        <!-- 公路赔偿事件询问笔录  -->
        <div class="title">公路赔偿事件询问笔录</div>
        <el-divider></el-divider>


        <!-- 公路赔偿事件调查报告  -->
        <div class="title">公路赔偿事件调查报告</div>
        <el-divider></el-divider>


        <!-- 公路赔偿通知书  -->
        <div class="title">公路赔偿通知书</div>
        <el-divider></el-divider>


        <!-- 公路赔（补）偿票据复印件  -->
        <div class="title">公路赔（补）偿票据复印件</div>
        <el-divider></el-divider>


        <!-- 公路赔偿案件结案报告  -->
        <div class="title">公路赔偿案件结案报告</div>
        <el-divider></el-divider>
        <div style="margin:0 20px;">
          <div class="title-second">勘察人</div>
          <el-divider></el-divider>
          <el-row style="margin: 0 20px 20px 0; text-align: right">
            <el-button type="primary" @click="addOne(5)">新增清单</el-button>
          </el-row>
          <div v-for="(item,index) in ruleForm.jabg.cbrList" :key="index">
            <el-form-item label="姓名">
              <el-input class="w_w" v-model="item.name" placeholder="请输入"></el-input>
            </el-form-item>
            <el-form-item label="身份证">
              <el-input class="w_w" v-model="item.idNumber" placeholder="请输入"></el-input>
            </el-form-item>
            <el-row style="margin: 0 20px 20px 0; text-align: right">
              <el-button v-if="index != 0" @click.prevent="removeDomain(5,index)" class="deleteBtn">删除</el-button>
            </el-row>
            <el-divider></el-divider>
          </div>
        </div>


        <!-- 公路赔偿案件管理文书送达回证  -->
        <div class="title">公路赔偿案件管理文书送达回证</div>
        <el-divider></el-divider>
        <el-form-item label="送达单位" prop="hz.sdUnit">
          <el-input class="w_w" v-model="ruleForm.hz.sdUnit" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="送达地点" prop="hz.sdAddress">
          <el-input class="w_w" v-model="ruleForm.hz.sdAddress" placeholder="请输入"></el-input>
        </el-form-item>


        <div class="btn">
          <el-button @click="goBack('ruleForm')">重置</el-button>
          <el-button  type="primary" @click="createDocument">生成文档</el-button>
          <el-button type="primary" @click="submitForm('ruleForm')">保存</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {saveDocument,createDocument} from '@/api/compensation/filingDocuments'
import {getDeptList} from '@/api/common.js'
import moment from 'moment'
export default {
  data() {
    return {
      edit: false,
      //复选框性别信息
      genderList:[
        {
          label:'男',
        },
        {
          label:'女'
        }
      ],
      // 复选框报案单位信息
      reportList:[
        {
          label:'晋中公司1',
        },
        {
          label:'晋中公司2',
        },
      ],
      ruleForm: {
        // 案件编号
        caseNumber:'',
        // 当事人基本信息
        dsrList:{
          name:'',
          gender:'',
          age:'',
          idNumber:'',
          address:'',
          phone:'',
          carPlate:'',
          carModel:'',
          occupation:'',
          ext1:'',
          ext2:'',
          ext3:''
        },
        // 公路赔偿案件立案审核表
        sjspb:{
          caseSource:'',
          saDate:''
        },
        // 高速公路路产赔偿协议
        pcxy:{
          handlingUnit:''
        },
        // 公路配补偿案件现场勘验报告
        kybg:{
          count:'',
          faTime:'',
          baUnitList:[],
          baPerson:'',
          baTime:'',
          ddTime:'',
          bhPersonList:[
            {
              name:'',
              address:'',
              occupation:'',
            }
          ],
          changeRecord:'',
          kyPersonList:[
            {
              name:'',
              occupation:'',
              divideWork:''
            }
          ],
          kyStartTime:'',
          kyEndTime:'',
          jzPersonList:[
            {
              name:'',
              gender:'',
              age:'',
              occupation:'',
            }
          ],
        },
        // 现场勘察平面图
        kcpmt:{
          attachId:'',
          unit:'',
          person:'',
          bPerson:'',
          date:''
        },
        // 公路赔（补）偿案件勘验检查笔录
        kyjcbl:{
          weather:'',
          kcrList:[
            {
              name:'',
              occupation:'',
            }
          ],
          byqrName:'',
          byqrOccupation:'',
          jlrName:'',
          jlrOccupation:''
        },
        //   公路赔偿事件询问笔录
        xwbl:{},
        //   公路赔偿事件调查报告
        dcbg:{},
        // 公路赔偿通知书
        tzs:{},
        //  公路赔（补）偿票据复印件
        pjfyj:{},
        //   公路赔偿案件结案报告
        jabg:{
          cbrList:[
            {
              name:'',
              idNumber:''
            }
          ]
        },
        //公路赔偿案件管理文书送达回证
        hz:{
          sdUnit:'',
          sdAddress:''
        }
      },
      rules: {
        caseNumber:[{ required: true, message: "请填写", trigger: "blur" }],
        'sjspb.caseSource': [{ required: true, message: "请填写", trigger: "blur" }],
        'sjspb.saDate': [{ required: true, message: "请选择", trigger: "change" }],
        'pcxy.handlingUnit': [{ required: true, message: "请填写", trigger: "blur" }],
        'kybg.count': [{ required: true, message: "请填写", trigger: "blur" }],
        'kybg.faTime': [{ required: true, message: "请选择", trigger: "change" }],
        'kybg.baUnitList': [
          { required: true, message: '请选择报案单位', trigger: 'change' }
        ],
        'kybg.baPerson': [{ required: true, message: "请填写", trigger: "blur" }],
        'kybg.baTime': [{ required: true, message: "请选择", trigger: "blur" }],
        'kybg.ddTime': [{ required: true, message: "请选择 ", trigger: "blur" }],
        'kybg.changeRecord': [{ required: true, message: "请填写", trigger: "blur" }],
        divideWork: [{ required: true, message: "请填写", trigger: "blur" }],
        'kybg.kyStartTime': [{ required: true, message: "请选择", trigger: "change" }],
        'kybg.kyEndTime': [{ required: true, message: "请选择", trigger: "change" }],
        occupation: [{ required: true, message: "请填写", trigger: "blur" }],
        'kcpmt.attachId': [{ required: true, message: "请填写", trigger: "blur" }],
        'kcpmt.unit': [{ required: true, message: "请填写", trigger: "blur" }],
        'kcpmt.person': [{ required: true, message: "请填写", trigger: "blur" }],
        'kcpmt.bPerson': [{ required: true, message: "请填写", trigger: "blur" }],
        'kcpmt.date': [{ required: true, message: "请选择", trigger: "change" }],
        'kyjcbl.weather': [{ required: true, message: "请填写", trigger: "blur" }],
        'kyjcbl.byqrName': [{ required: true, message: "请填写", trigger: "blur" }],
       'kyjcbl.byqrOccupation': [{ required: true, message: "请填写", trigger: "blur" }],
        'kyjcbl.jlrName': [{ required: true, message: "请填写", trigger: "blur" }],
        'kyjcbl.jlrOccupation': [{ required: true, message: "请填写", trigger: "blur" }],
        'hz.sdUnit': [{ required: true, message: "请填写", trigger: "blur" }],
        'hz.sdAddress': [{ required: true, message: "请填写", trigger: "blur" }],
      },
    };
  },
  created() {
    getDeptList({ parentId: 100, status: 0 }).then(
      res=>{
        this.reportList = res.data
      }
    )
  },
  mounted() {
  },
  methods: {
    // 添加人员函数
    addOne(val){
      switch (val){
        case 1:
          this.ruleForm.kybg.bhPersonList.push( {
            name:'',
            address:'',
            occupation:'',
          })
          break;
        case 2:
          this.ruleForm.kybg.kyPersonList.push( {
            name:'',
            occupation:'',
            divideWork:''
          })
          break;
        case 3:
          this.ruleForm.kybg.jzPersonList.push( {
            name:'',
            gender:'',
            age:'',
            occupation:'',
          })
          break;
        case 4:
          this.ruleForm.kyjcbl.kcrList.push( {
            name:'',
            occupation:'',
          })
          break;
        case 5:
          this.ruleForm.jabg.cbrList.push( {
            name:'',
            idNumber:''
          })
          break;
      }
    },
  //   删除人员函数
    removeDomain(item,index){
      switch (item){
        case 1:
          this.ruleForm.kybg.bhPersonList.splice(index,1)
          break;
        case 2:
          this.ruleForm.kybg.kyPersonList.splice(index,1)
          break;
        case 3:
          this.ruleForm.kybg.jzPersonList.splice(index,1)
          break;
        case 4:
          this.ruleForm.kyjcbl.kcrList.splice(index,1)
          break;
      }
    },
  //   提交表单信息
    submitForm(ruleForm){
      this.$refs[ruleForm].validate((valid)=>{
        if(valid){
          this.ruleForm.sjspb.saDate=moment(this.ruleForm.sjspb.saDate).format('yyyy-MM-DD');
          this.ruleForm.kybg.faTime = moment(this.ruleForm.kybg.faTime).format('yyyy-MM-DD HH:mm:ss');
          this.ruleForm.kybg.baTime = moment(this.ruleForm.kybg.baTime).format('yyyy-MM-DD HH:mm:ss');
          this.ruleForm.kybg.ddTime = moment(this.ruleForm.kybg.ddTime).format('yyyy-MM-DD HH:mm:ss');
          this.ruleForm.kybg.kyStartTime = moment(this.ruleForm.kybg.kyStartTime).format('yyyy-MM-DD HH:mm:ss');
          this.ruleForm.kybg.kyEndTime = moment(this.ruleForm.kybg.kyEndTime).format('yyyy-MM-DD HH:mm:ss');
          this.ruleForm.kcpmt.date = moment(this.ruleForm.kcpmt.date).format('yyyy-MM-DD HH:mm:ss');
          console.log(this.ruleForm)
          // saveDocument('LP20230615676016',this.ruleForm).then(
          //   res=>{
          //     console.log(res)
          //   }
          // )
        }else{
          console.log(222)
        }
      })

    },
  //   生成文档
    createDocument(){
      createDocument('LP20230615676016').then(
        res=>{
          console.log(res)
        }
      )
    }
  },
};
</script>

<style lang="scss" scoped>
.title {
  font-size: 17px;
  font-weight: bold;
}

.title-second {
  font-size: 15px;
  font-weight: bold;
}

.btn {
  margin-top: 40px;
  text-align: center;
}
.deleteBtn{
  margin-left: 100px;
}

.fiexArr {
  height: 40px;
  width: 50px;
  background-color: #F5F7FA;
  color: #909399;
  border: 1px solid #DCDFE6;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.mingcheng {
  width: 260px;
}
</style>
