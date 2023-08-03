<template>
  <div>

    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">公路赔偿案件立案审批表</div>
      <el-divider></el-divider>
      <el-row>

        <el-col :span="8">
          <el-form-item label="案件来源" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.sjspb.caseSource" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="受案时间" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.sjspb.saDate" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>


        <el-col :span="8">
          <el-form-item label="案由" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.sjspb.caseDesc" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>


      </el-row>

      <p>当事人基本情况</p>
      <el-row v-for="(t, i) in ruleForm1.sjspb.inners" :key="('3' + i) * Date.now()">
        <el-col :span="8">
          <el-form-item label="姓名" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.dsr.name" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="性别" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.dsr.gender" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="年龄" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.dsr.age" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="身份证号" prop="kybg.count">
            <el-input class="w_w" v-model="t.dsr.idNumber" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <el-form-item label="住址" prop="kybg.count">
            <el-input class="w_w" v-model="t.dsr.address" disabled placeholder=" "></el-input>
          </el-form-item>

        </el-col>

        <el-col :span="8">
          <el-form-item label="联系电话" prop="kybg.count">
            <el-input class="w_w" v-model="t.dsr.phone" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

      </el-row>

      <p>案件基本情况:</p>
      <el-row>
        <el-col :span="8">
          <el-form-item label="" prop="kybg.count">
            <el-input type="textarea" class="w_w" v-model="ruleForm1.sjspb.inners[0].record" :rows="6" disabled
                      placeholder=" "
            ></el-input>
          </el-form-item>
        </el-col>

      </el-row>


    </el-form>

    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">公路赔偿事件现场勘验报告</div>
      <el-divider></el-divider>
      <el-row>

        <el-col :span="8">
          <el-form-item label="案件" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kybg.caseDesc" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="初次或补充勘验" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kybg.count" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="发案地点" prop="">
            <el-input class="w_w" v-model="ruleForm1.kybg.faAddress" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="发案时间" prop="">
            <el-input class="w_w" v-model="ruleForm1.kybg.faTime" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="报案单位" prop="">
            <el-input class="w_w" v-model="ruleForm1.kybg.baUnit" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>


        <el-col :span="8">
          <el-form-item label="报案人" prop="">
            <el-input class="w_w" v-model="ruleForm1.kybg.baPerson" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="报案时间" prop="">
            <el-input class="w_w" v-model="ruleForm1.kybg.baTime" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="到达现场时间" prop="">
            <el-input class="w_w" v-model="ruleForm1.kybg.ddTime" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>


      </el-row>
      <p>保护现场人员:</p>
      <el-row v-for="(t, i) in ruleForm1.kybg.bhPersonList" :key="i + Date.now()">
        <el-col :span="8">
          <el-form-item label="姓名" prop="">
            <el-input class="w_w" v-model="t.name" disabled placeholder=" ">

            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="职业" prop="">
            <el-input class="w_w" v-model="t.occupation" disabled placeholder=" ">

            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="住址" prop="">
            <el-input class="w_w" v-model="t.address" disabled placeholder=" ">

            </el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col>
          <el-form-item label="现场有无变动或变动记录" prop="">
            <el-input class="w_w" v-model="ruleForm1.kybg.changeRecord" disabled placeholder=" "></el-input>

          </el-form-item>
        </el-col>

        <el-col>
          <el-form-item label="勘验记录" prop="">
            <el-input type="textarea" class="w_w" v-model="ruleForm1.kybg.record" :rows="6" disabled placeholder=" "
            ></el-input>

          </el-form-item>
        </el-col>
      </el-row>

      <p>现场勘验组成人员:</p>
      <el-row v-for="(t, i) in ruleForm1.kybg.kyPersonList" :key="i + t.name">

        <el-col :span="8">

          <el-form-item label="姓名" prop="">
            <el-input style="width:150px" class="w_w" v-model="t.name" disabled placeholder=" ">

            </el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="单位及职务" prop="">
            <el-input class="w_w" v-model="t.occupation" disabled placeholder=" ">

            </el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="分工" prop="">
            <el-input class="w_w" v-model="t.name" disabled placeholder=" ">

            </el-input>
          </el-form-item>


        </el-col>

        <!--        <el-col :span="8">-->
        <!--          <el-form-item label="签名" prop="">-->
        <!--            <el-input style="width:200px" class="w_w" v-model="t.address" disabled placeholder=" ">-->

        <!--            </el-input>-->
        <!--          </el-form-item>-->
        <!--        </el-col>-->
      </el-row>

      <span>勘测时间:</span>
      <el-row>
        <el-col>
          <el-form-item label="" prop="">
            自
            <el-input class="w_w" v-model="ruleForm1.kybg.kyStartTime" disabled placeholder=" "></el-input>
            至
            <el-input class="w_w" v-model="ruleForm1.kybg.kyEndTime" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <p>当事人情况:</p>
      <el-row v-for="(t, i) in ruleForm1.kybg.dsrList" :key="('1' + i) * Date.now()">
        <el-col :span="8">
          <el-form-item label="姓名" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.name" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="性别" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.gender" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="年龄" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.age" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="所在单位及职业" prop="kybg.count">
            <el-input class="w_w" v-model="t.occupation" disabled placeholder=" "></el-input>
            <!--            <span style="min-width: 150px; display: inline-block; padding: 3px 10px; background-color: #f5f7fa;">{{-->
            <!--              t.address + ' ' + t.occupation }}</span>-->
          </el-form-item>
        </el-col>

        <!--        <el-col :span="3">-->
        <!--          <el-form-item label="签名" prop="kybg.count">-->
        <!--            <el-input style="width:150px" class="w_w" v-model="t.name" disabled placeholder=" "></el-input>-->
        <!--          </el-form-item>-->
        <!--        </el-col>-->

      </el-row>

      <p>见证人:</p>
      <el-row v-for="(t, i) in ruleForm1.kybg.jzPersonList" :key="('2' + i) * Date.now()">
        <el-col :span="8">
          <el-form-item label="姓名" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.name" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="性别" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.gender" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="年龄" prop="kybg.count">
            <el-input style="width:150px" class="w_w" v-model="t.age" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="所在单位及职业" prop="kybg.count">
            <!-- <el-input class="w_w" v-model="t.address" disabled placeholder=" "></el-input> -->
            <el-input class="w_w" v-model="t.occupation" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <!--        <el-col :span="3">-->
        <!--          <el-form-item label="签名" prop="kybg.count">-->
        <!--            <el-input style="width:150px" class="w_w" v-model="t.name" disabled placeholder=" "></el-input>-->
        <!--          </el-form-item>-->
        <!--        </el-col>-->

      </el-row>


<!--      <p>备注:</p>-->
<!--      <el-row>-->
<!--        <el-col>-->
<!--          <el-form-item label="" prop="">-->
<!--            <el-input type="textarea" class="w_w" :rows="4" v-model="ruleForm1.kybg.remark" disabled></el-input>-->
<!--          </el-form-item>-->
<!--        </el-col>-->
<!--      </el-row>-->


    </el-form>


    <el-form>
      <div class="title">现场勘查平面图</div>
      <el-divider></el-divider>

      <div class="img-div" style="margin: 0 auto; width:150px; height:150px">
        <el-image
          style="width: 100%; height: 100%"
          :src="imgPath + ruleForm1.kcpmt.kcpmt.path"
          :preview-src-list="[imgPath + ruleForm1.kcpmt.kcpmt.path]"
        >
        </el-image>
        <!--        <img width="100%" height="100%" style="margin: 0px auto;" :src="imgPath + ruleForm1.kcpmt.kcpmt.path" alt="">-->
      </div>

      <el-row style="margin-top: 10px;">
        <el-col :span="8">
          <el-form-item label="时间" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.date" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="地点" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.location" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>


        <el-col :span="8">
          <el-form-item label="车辆" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.car" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="出事人" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.dsr" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="勘查单位" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.unit" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="勘查人" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.kcr" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>


        <el-col :span="8">
          <el-form-item label="被勘查人" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.bkcr" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="时间" prop="kybg.count">
            <el-input class="w_w" v-model="ruleForm1.kcpmt.date" disabled placeholder=" "></el-input>
          </el-form-item>
        </el-col>


      </el-row>

    </el-form>


    <el-form>
      <div class="title">公路赔（补）偿事件勘验检查笔录</div>
      <el-divider></el-divider>
      <div>案号:<span style="font-weight: 700">{{ ruleForm1.kyjcbl.caseNumber }}</span></div>

      <!--      <p>案由</p>-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="案由" prop="">
            <el-input type="textarea" class="w_w" v-model="ruleForm1.kyjcbl.caseDesc" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col>
          <el-form-item label="勘验时间" prop="">
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.kyStartTime" disabled></el-input>
            至
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.kyEndTime" disabled></el-input>

          </el-form-item>

        </el-col>
      </el-row>


      <el-row>
        <el-col :span="8">
          <el-form-item label="天气情况" prop="">
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.weather" disabled></el-input>
          </el-form-item>

        </el-col>


        <el-col :span="8">
          <el-form-item label="勘验场所" prop="">
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.address" disabled></el-input>
          </el-form-item>

        </el-col>
      </el-row>


      <p>勘验人:</p>
      <el-row v-for="(t, i) in ruleForm1.kyjcbl.kcrList" :key="('4' + i) * Date.now()">
        <el-col :span="8">
          <el-form-item label="名字" prop="">
            <el-input class="w_w" v-model="t.name" disabled></el-input>
          </el-form-item>

        </el-col>

        <el-col :span="8">
          <el-form-item label="地址" prop="">
            <el-input class="w_w" v-model="t.address" disabled></el-input>
          </el-form-item>

        </el-col>


        <el-col :span="8">
          <el-form-item label="职业" prop="">
            <el-input class="w_w" v-model="t.occupation" disabled></el-input>
          </el-form-item>

        </el-col>
      </el-row>


      <p>当事人或当事人代表:</p>
      <el-row v-for="(t, i) in ruleForm1.kyjcbl.dsrList" :key="('5' + i) * Date.now()">
        <el-col :span="8">
          <el-form-item label="名字" prop="">
            <el-input class="w_w" v-model="t.name" disabled></el-input>
          </el-form-item>

        </el-col>

        <el-col :span="8">
          <el-form-item label="地址" prop="">
            <el-input class="w_w" v-model="t.address" disabled></el-input>
          </el-form-item>

        </el-col>


        <el-col :span="8">
          <el-form-item label="职业" prop="">
            <el-input class="w_w" v-model="t.occupation" disabled></el-input>
          </el-form-item>

        </el-col>
      </el-row>

      <p>被邀请人</p>
      <el-row>
        <el-col :span="8">
          <el-form-item label="名字" prop="">
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.byrqName" disabled></el-input>
          </el-form-item>

        </el-col>


        <el-col :span="8">
          <el-form-item label="单位及职务" prop="">
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.byqrOccupation" disabled></el-input>
          </el-form-item>

        </el-col>
      </el-row>

      <p>记录人</p>
      <el-row>
        <el-col :span="8">
          <el-form-item label="名字" prop="">
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.jlr.name" disabled></el-input>
          </el-form-item>

        </el-col>


        <el-col :span="8">
          <el-form-item label="单位及职务" prop="">
            <el-input class="w_w" v-model="ruleForm1.kyjcbl.jlr.occupation" disabled></el-input>
          </el-form-item>

        </el-col>
      </el-row>

      <!--      <p>勘验情况及结果：</p>-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="勘验情况及结果" prop="">
            <el-input type="textarea" :rows="6" class="w_w" v-model="ruleForm1.kyjcbl.record" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>


    </el-form>


    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">公路赔偿案件调查报告</div>
      <el-divider></el-divider>

      <p>案号:<span style="font-weight: 700">{{ ruleForm1.dcbg.caseNumber }}</span></p>

      <!--      <p>案由</p>-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="案由" prop="">
            <el-input type="textarea" class="w_w" v-model="ruleForm1.dcbg.caseDesc" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <p>案件调查人员姓名及证件号:</p>
      <el-row v-for="(t, i) in ruleForm1.dcbg.dcrList" :key="('6' + i) * Date.now()">
        <el-col :span="8">
          <el-form-item label="姓名" prop="">
            <el-input class="w_w" v-model="t.name" disabled></el-input>
          </el-form-item>

        </el-col>

        <el-col :span="8">
          <el-form-item label="证件号" prop="">
            <el-input class="w_w" v-model="t.idNumber" disabled></el-input>
          </el-form-item>

        </el-col>


      </el-row>

      <p>当事人基本情况:</p>
      <div v-for="(item,index) in ruleForm1.dcbg.inners" :key="index">
        <el-row>
          <el-col :span="8">
            <el-form-item label="姓名" prop="">
              <el-input class="w_w" v-model="item.dsr.name" disabled></el-input>
            </el-form-item>

          </el-col>

          <el-col :span="8">
            <el-form-item label="单位名称" prop="">
              <el-input class="w_w" v-model="item.dsr.occupation" disabled></el-input>
            </el-form-item>

          </el-col>

          <el-col :span="8">
            <el-form-item label="地址" prop="">
              <el-input class="w_w" v-model="item.dsr.address" disabled></el-input>
            </el-form-item>

          </el-col>

          <el-col :span="8">
            <el-form-item label="法定代表人" prop="">
              <el-input class="w_w" v-model="item.dbr" disabled></el-input>
            </el-form-item>

          </el-col>

          <el-col :span="8">
            <el-form-item label="车辆所在地" prop="">
              <el-input class="w_w" v-model="item.dsr.carAddress" disabled></el-input>
            </el-form-item>

          </el-col>

          <el-col :span="8">
            <el-form-item label="车型" prop="">
              <el-input class="w_w" v-model="item.dsr.carPlate" disabled></el-input>
            </el-form-item>

          </el-col>

          <el-col :span="8">
            <el-form-item label="车牌号" prop="">
              <el-input class="w_w" v-model="item.dsr.carModel" disabled></el-input>
            </el-form-item>

          </el-col>

        </el-row>
      </div>


      <p>案件调查经过及结论</p>
      <el-row>
        <el-col :span="8">
          <el-form-item label="" prop="">
            <el-input type="textarea" class="w_w" :rows="6" v-model="ruleForm1.dcbg.inners[0].record" disabled
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

<!--      <p>备注</p>-->
<!--      <el-row>-->
<!--        <el-col :span="8">-->
<!--          <el-form-item label="" prop="">-->
<!--            <el-input type="textarea" class="w_w" v-model="ruleForm1.dcbg.inners[0].remark" disabled></el-input>-->
<!--          </el-form-item>-->
<!--        </el-col>-->
<!--      </el-row>-->


    </el-form>

    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">公路赔偿案件管理文书送达回证</div>
      <el-divider></el-divider>
      <p>案号:<span style="font-weight: 700">{{ ruleForm1.kyjcbl.caseNumber }}</span></p>
      <!--      <p>案由：</p>-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="案由" prop="">
            <el-input class="w_w" type="textarea" v-model="ruleForm1.hz.caseDesc" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!--      <p>受送达人：</p>-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="受送达人" prop="">
            <el-input class="w_w" v-model="ruleForm1.hz.inners[0].ssdr" disabled></el-input>
          </el-form-item>
        </el-col>


        <!--      <p>送达单位：</p>-->
        <el-col :span="8">
          <el-form-item label="送达单位" prop="">
            <el-input class="w_w" v-model="ruleForm1.hz.sdUnit" disabled></el-input>
          </el-form-item>
        </el-col>

        <!--      <p>送达地点：</p>-->
        <!--      <el-row>-->
        <el-col :span="8">
          <el-form-item label="送达地点" prop="">
            <el-input class="w_w" v-model="ruleForm1.hz.sdAddress" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>


      <el-table :data="ruleForm1.hz.inners" style="width: 100%;margin-bottom: 28px">
        <el-table-column prop="wsmc" label="送达文书名称">
        </el-table-column>

        <el-table-column prop="sdr" label="送达人">
        </el-table-column>

        <el-table-column prop="sdrq" label="收到日期">
        </el-table-column>

        <el-table-column prop="ssdr" label="受送达人">
        </el-table-column>

      </el-table>


      <!--      <p>备注：</p>-->
      <!--      <el-row>-->
      <!--        <el-col :span="8">-->
      <!--          <el-form-item label="" prop="">-->
      <!--            <el-input type="textarea" class="w_w" v-model="ruleForm1.hz.inners[0].record" disabled></el-input>-->
      <!--          </el-form-item>-->
      <!--        </el-col>-->
      <!--      </el-row>-->


    </el-form>


    <!--    <el-form v-if="ruleForm1.tzs_cg != null" :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">-->
    <!--      <div class="title">公路赔偿通知书（存根）</div>-->
    <!--      <el-divider></el-divider>-->
    <!--      <p>案号:{{ ruleForm1.tzs_cg == null ? '' : ruleForm1.tzs_cg.caseNumber }}</p>-->

    <!--      <div class="basic-information" v-for="(t, i) in (ruleForm1.tzs_cg == null ? [] : ruleForm1.tzs_cg.inners)"-->
    <!--        :key="('7' + i) * Date.now()">-->
    <!--        <p>当事人基本情况</p>-->
    <!--        <el-row>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="姓名" prop="">-->
    <!--              <el-input class="w_w" v-model="t.dsr.name" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="住址" prop="">-->
    <!--              <el-input class="w_w" v-model="t.dsr.address" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="单位名称" prop="">-->
    <!--              <el-input class="w_w" v-model="t.dsr.occupation" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="车辆所在地" prop="">-->
    <!--              <el-input class="w_w" v-model="t.dsr.carAddress" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="车型" prop="">-->
    <!--              <el-input class="w_w" v-model="t.dsr.carModel" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="车牌号" prop="">-->
    <!--              <el-input class="w_w" v-model="t.dsr.carPlate" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="时间" prop="">-->
    <!--              <el-input class="w_w" v-model="ruleForm1.tzs.date" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="地点" prop="">-->
    <!--              <el-input class="w_w" v-model="ruleForm1.tzs.address" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--        </el-row>-->

    <!--        <p>事实认定</p>-->
    <!--        <el-row>-->
    <!--          <el-col :span="8">-->
    <!--            <el-form-item label="" prop="">-->
    <!--              <el-input type="textarea" class="w_w" v-model="t.record" disabled></el-input>-->
    <!--            </el-form-item>-->
    <!--          </el-col>-->
    <!--        </el-row>-->

    <!--      </div>-->

    <!--      <el-row>-->
    <!--        <el-col :span="8">-->
    <!--          <el-form-item label="执行人" prop="">-->
    <!--            <el-input class="w_w" v-model="ruleForm1.tzs_cg.zxr" disabled></el-input>-->
    <!--          </el-form-item>-->
    <!--        </el-col>-->

    <!--        <el-col :span="8">-->
    <!--          <el-form-item label="日期" prop="">-->
    <!--            <el-input class="w_w" v-model="ruleForm1.tzs_cg.date" disabled></el-input>-->
    <!--          </el-form-item>-->
    <!--        </el-col>-->
    <!--      </el-row>-->


    <!--      <p>备注：</p>-->
    <!--      <el-row>-->
    <!--        <el-col :span="8">-->
    <!--          <el-form-item label="" prop="">-->
    <!--            <el-input type="textarea" class="w_w" v-model="ruleForm1.tzs_cg.remark" disabled></el-input>-->
    <!--          </el-form-item>-->
    <!--        </el-col>-->
    <!--      </el-row>-->


    <!--    </el-form>-->


    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">公路赔偿案件询问笔录</div>
      <el-divider></el-divider>
      <p>案号:<span style="font-weight: 700">{{ ruleForm1.xwbl.caseNumber }}</span></p>
      <el-row>
        <el-col :span="8">
          <el-form-item label="时间" prop="">
            <el-input class="w_w" v-model="ruleForm1.xwbl.date" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="地点" prop="">
            <el-input class="w_w" v-model="ruleForm1.xwbl.dd" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="询问人" prop="">
            <el-input class="w_w" v-model="ruleForm1.xwbl.xwr" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="记录人" prop="">
            <el-input class="w_w" v-model="ruleForm1.xwbl.jlr" disabled></el-input>
          </el-form-item>
        </el-col>

      </el-row>

      <el-row v-for="(t, i) in ruleForm1.xwbl.inners" :key="('8' + i) * 1 * Date.now()">

        <el-col :span="8">
          <el-form-item label="被询问人" prop="">
            <el-input class="w_w" v-model="t.person.name" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="性别" prop="">
            <el-input class="w_w" v-model="t.person.gender" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="年龄" prop="">
            <el-input class="w_w" v-model="t.person.age" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="与案件关系" prop="">
            <el-input class="w_w" v-model="t.relation" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="工作单位及职务" prop="">
            <el-input class="w_w" v-model="t.person.occupation" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="电话" prop="">
            <el-input class="w_w" v-model="t.person.phone" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="地址" prop="">
            <el-input class="w_w" v-model="t.person.address" disabled></el-input>
          </el-form-item>

        </el-col>

        <el-col :span="8">
          <el-form-item label="邮编" prop="">
            <el-input class="w_w" v-model="t.yb" disabled></el-input>
          </el-form-item>
        </el-col>

      </el-row>

    </el-form>


    <el-form v-if="ruleForm1.jabg != null" :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">公路赔偿案件结案报告</div>
      <el-divider></el-divider>
      <p>案号:<span style="font-weight: 700">{{ ruleForm1.jabg.caseNumber }}</span></p>

      <!--      <p>案由</p>-->
      <el-row>
        <el-col :span="12">
          <el-form-item label="案由" prop="">
            <el-input class="w_w" type="textarea" v-model="ruleForm1.jabg.caseDesc" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <p>案件承办人</p>
      <div class="undertaker" v-for="(t, i) in ruleForm1.jabg.cbrList" :key="('9' + i) * Date.now()">
        <el-row>
          <el-col :span="8">
            <el-form-item label="姓名" prop="">
              <el-input class="w_w" v-model="t.name" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="证件号" prop="">
              <el-input class="w_w" v-model="t.idNumber" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <p>赔偿决定:</p>
      <p> {{ ruleForm1.jabg.pcjd }}</p>

      <p>执行情况</p>
      <p> {{ ruleForm1.jabg.zxqk }}</p>


    </el-form>


    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">票据复印件</div>
      <el-divider></el-divider>

      <div class="bill" v-for="(t, i) in ruleForm1.pjfyj.inners" :key="('9' + i) * Date.now()">
        <el-form-item label="车牌" prop="">
          <el-input class="w_w" v-model="t.carPlate" disabled></el-input>
        </el-form-item>
        <div v-for="(item,index) in t.images" :key="item.id" >
        <el-image
          style="width: 150px; height: 150px;margin-left: 140px;margin-bottom: 20px"
          :src="imgPath+item.path"
          :preview-src-list="[imgPath+item.path]"
        >
        </el-image>
        </div>
        <!--        <img v-for="img in t.images" :key="img.id" width="200px" height="200px" :src="imgPath + t.path" alt="">-->
      </div>
    </el-form>

    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">驾驶证身份证行车证复印件</div>
      <el-divider></el-divider>
      <div v-for="(item,index) in ruleForm1.zfyj.inners" :key="index * Date.now()">
        <el-form-item label="当事人姓名" prop="">
          <el-input class="w_w" v-model="item.dsr.name" disabled></el-input>
        </el-form-item>
        <div style="margin-bottom: 20px;margin-left: 17px;display: flex">
          <span class="spanName" >车辆行驶证复印件</span>
          <div v-for="(item1,index1) in item.xszList" style="margin-right: 10px">
            <el-image
              style="width: 100px; height: 100px"
              :src="imgPath+item1.path"
              :preview-src-list="[imgPath+item1.path]"
            >
            </el-image>
          </div>
          </div>
          <div style="margin-bottom: 20px;margin-left: 17px;display: flex">
            <span class="spanName">车辆驾驶证复印件</span>
            <div v-for="(item1,index1) in item.jszList" style="margin-right: 10px">
              <el-image
                style="width: 100px; height: 100px"
                :src="imgPath+item1.path"
                :preview-src-list="[imgPath+item1.path]"
              >
              </el-image>
            </div>
          </div>

            <div style="margin-bottom: 20px;margin-left: 44px;display: flex">
              <span class="spanName">身份证复印件</span>
              <div v-for="(item1,index1) in item.sfzList" style="margin-right: 10px">
                <el-image
                  style="width: 100px; height: 100px"
                  :src="imgPath+item1.path"
                  :preview-src-list="[imgPath+item1.path]"
                >
                </el-image>
              </div>
            </div>
            </div>
    </el-form>


    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">照片</div>
      <el-divider></el-divider>

      <el-row>
        <el-col :span="8">
          <el-form-item label="时间" prop="">
            <el-input class="w_w" v-model="ruleForm1.zp.date" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="桩号" prop="">
            <el-input class="w_w" v-model="ruleForm1.zp.zh" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="摄影人" prop="">
            <el-input class="w_w" v-model="ruleForm1.zp.syr" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <div v-for="(t, i) in ruleForm1.zp.inners" :key="('10' + i) * Date.now()">
        <el-row>
          <el-col :span="12">
            <el-form-item label="车号" prop="">
              <!-- <el-input  class="w_w" v-model="ruleForm1.zp.zh " disabled></el-input> -->
              <el-input class="w_w" v-model="t.ch" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div v-for="(item,index) in t.images" :Key="item.ch">
          <el-image
            style="width: 150px; height: 150px;margin-left: 140px;margin-bottom: 20px"
            :src="imgPath + item.path"
            :preview-src-list="[imgPath + item.path]"
          >
          </el-image>
        </div>
      </div>

    </el-form>

    <el-form v-if="ruleForm1.pcxy!=null" :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
      <div class="title">{{ ruleForm1.pcxy.companyDesc }}公司高速公路路产赔偿协议</div>
      <el-divider></el-divider>

      <el-row>
        <el-col :span="8">
          <el-form-item label="赔偿协议编号" prop="">
            <el-input class="w_w" v-model="ruleForm1.pcxy.tzsNumber" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="路段及桩号" prop="">
            <el-input class="w_w" v-model="ruleForm1.pcxy.roadDirection" disabled></el-input>
          </el-form-item>
        </el-col>


      </el-row>

      <div class="compensate-for">

        <el-row v-for="(t, i) in ruleForm1.pcxy.inners" :key="('11' + i) * Date.now()">
          <el-col :span="8">
            <el-form-item label="赔偿金额(元)" prop="">
              <el-input class="w_w" v-model="t.chineseAmount" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="车型车牌" prop="">
              <el-input class="w_w" v-model="t.car" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="事实认定" prop="">
              <el-input type="textarea" :rows="6" class="w_w" v-model="t.record" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>

      </div>


    </el-form>


  </div>
</template>

<script>
import { getAllDocData } from '@/api/roadProducts/tReportClaimInfo'
import moment from 'moment/moment'

export default {
  data() {
    return {
      loading:true,
      imgPath: '',
      ruleForm1: {
        businessId: this.$route.query.id,
        status: '',
        handler: '',
        claimType: '',
        date: moment(new Date()).format('YYYY-MM-DD'),
        time: moment(new Date()).format('YYYY-MM-DD HH:mm'),
        claimAmount: 0,
        receivedAmount: '',
        unreceivedAmount: '',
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
          qd: []
        },
        // 公路赔偿事件立案审批表
        sjspb: {
          caseDesc: '',
          caseNumber: '',
          caseSource: '',
          saDate: '',
          inners: [{
            dsr: {
              name: '',
              gender: '',
              age: '',
              idNumber: '',
              address: '',
              phone: ''
            },
            dlr: {
              name: '',
              address: '',
              phone: ''
            },
            frmc: '',
            fddbr: '',
            dz: '',
            lxdh: '',
            record: ''
          }]
        },
        // 公路配补偿事件现场勘验报告
        kybg: {
          caseDesc: '',
          count: '',
          faAddress: '',
          faTime: '',
          baUnit: '',
          baPerson: '',
          baTime: '',
          ddTime: '',
          bhPersonList: [
            {
              name: '',
              address: '',
              occupation: ''
            }
          ],
          changeRecord: '',
          record: '',
          kyPersonList: [
            {
              name: '',
              occupation: '',
              divideWork: ''
            }
          ],
          kyStartTime: '',
          kyEndTime: '',
          jzPersonList: [
            {
              name: '',
              gender: '',
              age: '',
              occupation: ''
            }
          ],
          dsrList: [{
            carPlate:'',
            carModel:'',
            name: '',
            gender: '',
            age: '',
            address: '',
            occupation: '',
            lossesInfoList: [{
              name: '',
              unitPrice: '',
              count: '',
              subtotal: ''
            }]
          }],
          remake: ''
        },
        // 现场勘察平面图
        kcpmt: {
          kcpmt: {
            id: null,
            path: null
          },
          record: '',
          unit: '',
          kcr: '',
          bkcr: '',
          date: '',
          location: '',
          car: '',
          dsr: ''
        },
        // 公路赔（补）偿事件勘验检查笔录
        kyjcbl: {
          caseNumber: '',
          caseDesc: '',
          kyStartTime: '',
          kyEndTime: '',
          weather: '',
          address: '',
          kcrList: [
            {
              name: '',
              occupation: ''
            }
          ],
          dsrList: [
            {
              name: '',
              occupation: ''
            }
          ],
          jlr: {
            name: '',
            occupation: ''
          },
          byrqName:'',
          byqrOccupation:'',
          record: ''
        },
        // 事情经过
        sqjg: {
          inners: [
            {
              record: '',
              ext1: '',
              ext2: ''
            }
          ]
        },
        //   公路赔偿事件询问笔录
        xwbl: {
          caseNumber:'',
          date: '',
          dd: '',
          xwr:'',
          jlr:'',
          inners: [{
            relation: '',
            yb: '',
            person: {
              name: '',
              gender: '',
              age: '',
              address: '',
              phone: '',
              occupation: ''
            }
          }]
        },
        //   公路赔偿事件调查报告
        dcbg: {
          caseNumber: '',
          caseDesc: '',
          inners: [{
            record: '',
            remark: '',
            dbr: '',
            dsr: {
              name: '',
              address: '',
              occupation: '',
              carModel: '',
              carPlate:'',
              carAddress: ''
            }
          }],
          dcrList: [{
            name: '',
            idNumber: ''
          }]

        },
        // 公路赔偿通知书
        tzs: {
          caseNumber: '',
          address: '',
          date: '',
          ext1: '',
          zxr: '',
          remake: '',
          inners: [{
            record: '',
            dsr: {
              name: '',
              address: '',
              dlr:{
                name:''
              },
              carModel: '',
              carPlate: '',
              occupation: '',
              carAddress: ''
            }
          }
          ]
        },
        //  公路赔（补）偿票据复印件
        pjfyj: {
          inners: [
            {
              carPlate: '',
              images: []
            }
          ]
        },
        // 行驶证、驾驶证及身份证复印件
        zfyj: {
          inners: [
            {
              dsr:{
                name:''
              },
              xszList: [],
              jszList: [],
              sfzList: []
            }
          ]

        },
        //   公路赔偿事件结案报告
        jabg: {
          caseNumber: '',
          caseDesc: '',
          pcjd: '',
          zxqk: '',
          cbrList: [
            {
              name: '',
              idNumber: ''
            }
          ]
        },
        //公路赔偿事件管理文书送达回证
        hz: {
          caseNumber: '',
          caseDesc: '',
          sdUnit: '',
          sdAddress: '',
          inners: [
            {
              wsmc: '',
              sdr: '',
              sdrq: '',
              ssdr: '',
              remake: ''
            }
          ]
        },
        //   照片
        zp: {
          date: '',
          zh: '',
          syr: '',
          inners: [
            {
              ch: '',
              images: []
            }
          ]
        },
        // 高速公路路产赔偿协议
        pcxy: {
          caseNumber: '',
          companyDesc: '',
          dd: '',
          zd: '',
          tzsNumber: '',
          roadDirection: '',
          handlingUnit: '',
          pcbh: '',
          inners: [{
            car: '',
            record: '',
            lossRecord: '',
            amount: '',
            chineseAmount: ''
          }]
        }
      }
    }
  },
  mounted() {
    this.imgPath = process.env.VUE_APP_BASE_API
    this.getData()
  },
  methods:{
    getData(){
      getAllDocData(this.$route.query.id).then(
        res => {
           this.ruleForm1 = res.data
          // 数据处理
          if (!this.ruleForm1.kybg.bhPersonList) {
             this.ruleForm1.kybg.bhPersonList = [
              {
                name: '',
                address: '',
                occupation: ''
              }]
          }
          if (!this.ruleForm1.kybg.kyPersonList) {
             this.ruleForm1.kybg.kyPersonList = [
              {
                name: '',
                occupation: '',
                divideWork: ''
              }
            ]
          }
          if (!this.ruleForm1.kybg.jzPersonList) {
             this.ruleForm1.kybg.jzPersonList = [
              {
                name: '',
                gender: '',
                age: '',
                occupation: ''
              }
            ]
          }
          if (!this.ruleForm1.kybg.dsrList) {
             this.ruleForm1.kybg.dsrList = [{
              carPlate:'',
              carModel:'',
              name: '',
              gender: '',
              age: '',
              address: '',
              occupation: '',
              lossesInfoList: [{
                name: '',
                unitPrice: '',
                count: '',
                subtotal: ''
              }]
            }]
          }
          // 平面图数据处理
          if (!this.ruleForm1.kcpmt.kcpmt) {
             this.ruleForm1.kcpmt.kcpmt = {
              id: '',
              path: ''
            }
          }
          // 公路赔偿事件勘察验查笔录数据处理
          if (!this.ruleForm1.kyjcbl.kcrList ||  this.ruleForm1.kyjcbl.kcrList.length == 0) {
             this.ruleForm1.kyjcbl.kcrList = [
              {
                name: '',
                occupation: ''
              }
            ]
          }
          if (!this.ruleForm1.kyjcbl.dsrList ||  this.ruleForm1.kyjcbl.dsrList.length == 0) {
             this.ruleForm1.kyjcbl.dsrList = [
              {
                name: '',
                occupation: ''
              }
            ]
          }
          if (!this.ruleForm1.kyjcbl.jlr) {
             this.ruleForm1.kyjcbl.jlr = {
              name: '',
              occupation: ''
            }
          }
          // 行驶证、驾驶证及身份证复印件数据处理
          if (!this.ruleForm1.zfyj.inners ||  this.ruleForm1.zfyj.inners.length == 0) {
             this.ruleForm1.zfyj.inners = [
              {
                dsr:{
                  name:''
                },
                xszList: [],
                jszList: [],
                sfzList: []
              }
            ]
          }
          if(!this.ruleForm1.zfyj.inners[0].xszList)  this.ruleForm1.zfyj.inners[0].xszList = []
          if(!this.ruleForm1.zfyj.inners[0].jszList)  this.ruleForm1.zfyj.inners[0].jszList = []
          if(!this.ruleForm1.zfyj.inners[0].sfzList)  this.ruleForm1.zfyj.inners[0].sfzList = []
           this.ruleForm1.zfyj.inners.map((item) => {
            if (!item.dsr)
              item.dsr = {
                name: ''
              }
          })
          // 照片数据处理
          if (!this.ruleForm1.zp.inners ||  this.ruleForm1.zp.inners.length == 0) {
             this.ruleForm1.zp.inners = [
              {
                ch: '',
                images: []
              }
            ]
          }
          if (!this.ruleForm1.zp.inners[0].images) {
             this.ruleForm1.zp.inners[0].images = []
          }
          //公路赔偿事件询问笔录数据处理
          if (!this.ruleForm1.xwbl.inners ||  this.ruleForm1.xwbl.inners?.length == 0) {
             this.ruleForm1.xwbl.inners = [{
              relation: '',
              yb: '',
              person: {
                name: '',
                gender: '',
                age: '',
                address: '',
                phone: '',
                occupation: ''
              }
            }]
          }
          if (!this.ruleForm1.xwbl.inners[0].person ||  this.ruleForm1.xwbl.inners[0].person == {}) {
             this.ruleForm1.xwbl.inners[0].person = {
              name: '',
              gender: '',
              age: '',
              address: '',
              phone: '',
              occupation: ''
            }
          }
          // 公路赔偿事件调查报告数据处理
          if (!this.ruleForm1.dcbg.inners ||  this.ruleForm1.dcbg.inners.length == 0) {
             this.ruleForm1.dcbg.inners = [{
              record: '',
              remark: '',
              dbr: '',
              dsr: {
                name: '',
                address: '',
                occupation: '',
                carModel: '',
                carPlate:'',
                carAddress: ''
              }
            }]
          }
          if (!this.ruleForm1.dcbg.dcrList ||  this.ruleForm1.dcbg.dcrList.length == 0) {
             this.ruleForm1.dcbg.dcrList = [{
              name: '',
              idNumber: ''
            }]
          }
          if (!this.ruleForm1.dcbg.inners[0].dsr ||  this.ruleForm1.dcbg.inners[0].dsr == {}) {
             this.ruleForm1.dcbg.inners[0].dsr = {
              name: '',
              address: '',
              occupation: '',
              carModel: '',
              carPlate:'',
              carAddress: ''
            }
          }
          // 公路赔偿通知书数据处理
          if(!this.ruleForm1.tzs) this.ruleForm1.tzs = {
            caseNumber: '',
            address: '',
            date: '',
            ext1: '',
            zxr: '',
            remake: '',
            inners: [{
              record: '',
              dsr: {
                name: '',
                address: '',
                dlr:{
                  name:''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            ]
          }
          if (!this.ruleForm1.tzs.inners ||  this.ruleForm1.tzs.inners.length == 0) {
             this.ruleForm1.tzs.inners = [{
              record: '',
              dsr: {
                name: '',
                address: '',
                dlr:{
                  name:''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            ]
          }
           this.ruleForm1.tzs.inners =  this.ruleForm1.tzs.inners.map((item)=>{
            if (!item.dsr || item.dsr == {}) {
              item.dsr = {
                name: '',
                address: '',
                dlr:{
                  name:''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            if(!item.dsr.dlr||item.dsr.dlr =={}){
              item.dsr.dlr = {
                name:''
              }
            }
            return item
          })
          // 公路赔偿事件管理文书送达回证数据处理
          if (!this.ruleForm1.hz.inners ||  this.ruleForm1.hz.inners.length == 0) {
             this.ruleForm1.hz.inners = [
              {
                wsmc: '',
                sdr: '',
                sdrq: '',
                ssdr: '',
                remake: ''
              }
            ]
          }
          // 公路赔偿事件结案报告数据处理
          if (!this.ruleForm1.jabg.cbrList ||  this.ruleForm1.jabg.cbrList.length == 0) {
             this.ruleForm1.jabg.cbrList = [
              {
                name: '',
                idNumber: ''
              }
            ]
          }
          // 高速公路路产赔偿协议数据处理
          if (!this.ruleForm1.pcxy.inners ||  this.ruleForm1.pcxy.inners.length == 0) {
             this.ruleForm1.pcxy.inners = [{
              car: '',
              record: '',
              lossRecord: '',
              amount: '',
              chineseAmount: ''
            }]
          }
          // 公路赔（补）偿票据复印件数据处理
          if (!this.ruleForm1.pjfyj.inners ||  this.ruleForm1.pjfyj.inners.length == 0) {
             this.ruleForm1.pjfyj.inners = [
              {
                carPlate: '',
                images: []
              }
            ]
          }
          if(!this.ruleForm1.pjfyj.inners[0].images)  this.ruleForm1.pjfyj.inners[0].images = []
          this.loading = false
        }
      )
    }

  }
}
</script>

<style lang="scss" scoped>
.title {
  font-size: 17px;
  font-weight: bold;
}
.spanName{
  text-align: right;
  vertical-align: middle;
  float: left;
  font-size: 14px;
  color: #606266;
  line-height: 40px;
  padding: 0 12px 0 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  font-weight: 700;
}
</style>
