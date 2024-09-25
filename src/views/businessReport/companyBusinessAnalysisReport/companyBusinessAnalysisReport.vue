<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="年份" prop=""> </el-form-item>
        <el-date-picker v-model="formInline.year" type="year" placeholder="选择年" value-format="yyyy">
        </el-date-picker>
        <el-form-item label="月份">
          <el-select v-model="formInline.month" placeholder="月份" @change="changeMonth" clearable @clear="clearMonth">
            <el-option v-for="(item,index) in monthList" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="业务类型">
          <el-select v-model="formInline.typeDept" placeholder="业务类型" @change="changeTypeDept" clearable @clear="clearTypeDept">
            <el-option v-for="(item,index) in typeList" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item style="margin-left: 10px">
          <el-button @click="searchData" type="primary">查询</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="pdf">
      <!-- <object type="application/pdf" data="/public/2022cwbg.pdf" width="550" height="550">
      </object> -->
      <!-- <iframe src="/public/2022cwbg.pdf" width="100%" height="700px" frameborder="0"></iframe> -->
      <!-- <pdf v-for="currentPage in pageCount" :key="currentPage" :src="src" :page="currentPage" @loaded="loadPdfHandler"> 
    </pdf>-->
    </div>
    <div class="r_info" v-loading='loading'>
      <p class="title1 sj">概述</p>
      <p class="txt sj"> 集团公司所辖高速公路运营单位共{{dept.totalGSCount||''}}家，其中{{dept.hdxGSCount||''}}家政府还贷路段公司与{{dept.jyxGSCount||''}}家经营性路段公司。</p>
      <p class="txt sj">其中，政府还贷路段公司设有{{dept.hdxDDCount||''}}个路网运行保障部，{{dept.hdxXCCount||''}}个路网运行保障队和{{dept.hdxQZCount||''}}个清障服务中队/中心；
        经营性路段公司设有{{dept.jyxDDCount||''}}个路网运行保障大队、{{dept.jyxXCCount||''}}个路网运行保障队和{{dept.jyxQZCount||''}}个清障服务中队。在役巡查车辆共计{{dept.xcVehicleCount||''}}辆，在役清障车辆共计{{dept.qzVehicleCount||''}}辆。
        12月份，集团公司共执行路网巡查任务计{{summary.xcCount||''}}次，巡查率{{summary.xcRate||''}}%，任务完成率{{summary.xcWCRate||''}}%；实施清障任务共计{{summary.qzCount||''}}次，10分钟出发率{{summary.qz10MinuteDepartureRate||''}}%，40分钟到达率{{summary.qz40MinuteArrivalRate||''}}%，平均作业时间{{summary.qzAvgWorkTime||''}}分钟；办理路产赔偿事件共{{summary.lpCount||''}}件，应收金额{{summary.lpYSAmount||''}}万元，实收金额{{summary.lpSSAmount||''}}万元，办结率为{{summary.lpBJRate||''}}%，赔付率为{{summary.lpPFRate||''}}%；办理涉路施工业务共{{summary.slCount||''}}起，已办结{{summary.slBJCount||''}}起，总收入{{summary.slTotalAmount||''}}万元，已办理收入{{summary.slYBLAmount||''}}万元。</p>
      <p class="txt sj">
        {{
        year
      }}年，集团公司路赔、清障、涉路施工赔补偿、路网四项收入共计{{
        total.yearTotalAmount 
        }}万元，同比增长{{
          total.yearRatio
        }}%。其中，路赔收入基本与上一年度持平;清障收入累计{{
          total.qzjyTotalAmount 
        }}万元，是{{ year - 1 }}年的{{
          total.qzjyMultiple
      }}倍；涉路施工收入{{
        total.slsgTotalAmount 
        }}万元，是{{ year - 1 }}年的{{
          total.slsgMultiple
      }}倍；赔补偿收入{{
        total.pbcTotalAmount 
        }}万元，是{{ year - 1 }}年的{{
          total.pbcMultiple
      }}倍。现将各项具体情况分析如下:
      </p>
      <!-- 路网 -->
      <div v-show="typeDept && typeDept.split(',').includes('4')">
        <p class="title1 sj">{{ year }} 年路网巡查情况</p>
        <p class="txt sj">{{month}}月，巡查里程共计{{xc.totalMileage ||''}}公里，较去年同期同比{{xc.totalMileageYOY>0?'增加':'减少'}}{{xc.totalMileageYOY ||''}}%，较上月环比{{xc.totalMileageMOM>0?'增加':'减少'}}{{xc.totalMileageMOM ||''}}%，总体巡查完成率为{{xc.wcRate||''}}%，同比{{xc.wcRateYOY>0?'增加':'减少'}}{{xc.wcRateYOY ||''}}%，环比增加(减少){{xc.wcRateMOM>0?'增加':'减少'}}{{xc.wcRateMOM ||''}}%，其中巡查完成率排名前三的公司为{{(xc.topThreeName.length>0 &&  xc.topThreeName.join(','))||''}}，巡查完成率分别为{{ (xc.topThreeRatio.length>0 && xc.topThreeRatio.join(','))||''}}。巡查完成率排名后三的公司为{{ (xc.bottomThreeName.length>0 &&xc.bottomThreeName.join(','))||''}}，巡查完成率分别为{{ (xc.bottomThreeRatio.length>0 && xc.bottomThreeRatio.join(','))||''}}。</p>
      </div>
      <!-- 清障 -->
      <div v-show="typeDept && typeDept.split(',').includes('3')">
        <p class="title1 sj">{{ year }} 年清障收入情况</p>
        <p class="txt sj">清障任务共计{{qz.totalCount}}个，较去年同期同比{{qz.totalCountYOY>0?'上涨':'下降'}}{{qz.totalCountYOY}}%,较上月环比{{qz.totalCountMOM>0?'上涨':'下降'}}{{qz.totalCountMOM}}%。其中，故障任务数{{qz.gzCount}}个，同比{{qz.gzCountYOY>0?'上涨':'下降'}}{{qz.gzCountYOY}}%，环比{{qz.gzCountMOM>0?'上涨':'下降'}}{{qz.gzCountMOM}}%；事故任务数为{{qz.sgCount}}个，同比{{qz.sgCountYOY>0?'上涨':'下降'}}{{qz.sgCountYOY}}%，环比{{qz.sgCountMOM>0?'上涨':'下降'}}{{qz.sgCountMOM}}%。</p>

        <p class="title2 sj">1.总体情况</p>
        <div class="item">
          <p class="txt">
            {{
          year
        }}年1月20日起启用新的清障收费标准，集团公司全年累计完成清障收入{{
            item.total9.total
          }}万元,是{{
            year - 1
          }}年的2.18倍。其中，高速公路管理公司年累计收入{{
            item.total9.totalGS
          }}万元，占比{{ item.total9.totalGZ }}%;经营性路段公司年累计收入{{
          item.total9.totalJS
        }}万元，占比{{ item.total9.totalJZ }}%。
          </p>
        </div>
        <div class="item fljcc">
          <!-- 图数据 -->
          <div style="width: 100%; text-align: center">
            <p>{{ year }}年度清障收入占比情况<br />(单位：万元)</p>
            <div ref="Chart15" style="height: 314px; width: 100%"></div>
          </div>
        </div>
        <p class="title2 sj">2.各月份清障收入情况比较</p>
        <div class="item">
          <p class="txt">
            {{ year }}年月平均收入{{
          item.total10.totalPJ
        }}万元，收入最高的月份分别为
            <span v-for="(item, index) in item.total10.totalList.slice(0, 1)"
              :key="(index + Math.random() * 100) * Math.random() * 100">{{ item.time }}月份</span>
            <!-- 。主要收入集中在第二、第三季度。 -->
          </p>
        </div>
        <div class="item fljcc">
          <!-- 图数据 -->
          <div style="width: 100%; text-align: center">
            <p>各月清障收入情况<br />(单位：万元)</p>
            <div ref="Chart16" style="height: 314px; width: 100%"></div>
          </div>
        </div>
        <p class="title2 sj">3.各公司清障收入情况比较</p>
        <div class="item">
          <p class="txt">
            {{ year }}年清障收入排名前三的公司分别为，<span v-for="(item, index) in item.total11.totalHBList"
              :key="(index + Math.random() * 100) * Math.random() * 100">{{ item.orgName }},共计收入
              {{ item.totalAmount   }}万元;</span>经营性路段公司中清障收入最多的公司是<span
              v-for="(item, index) in item.total11.totalList"
              :key="(index + Math.random() * 100) * Math.random() * 100">{{
              item.orgName }}</span>。
          </p>
        </div>
        <div class="item fljcc">
          <!-- 图数据 -->
          <div style="width: 100%; text-align: center">
            <p>高速公路管理公司清障收入情况<br />(单位：万元)</p>
            <div ref="Chart17" style="height: 314px; width: 100%"></div>
          </div>
          <div style="width: 100%; text-align: center">
            <p>经营性路段公司清障收入情况<br />(单位：万元)</p>
            <div ref="Chart18" style="height: 314px; width: 100%"></div>
          </div>
        </div>
      </div>
      <!-- 路赔 -->
      <div v-show="typeDept && typeDept.split(',').includes('1')">
        <p class="title1 sj">{{ year }} 年路赔收入情况</p>
        <p class="txt sj">路产保护管理系统{{this.formInline.month?'本月':'本年'}}产生各类路产赔补偿案件工单共计{{lp.totalCount || ''}}起，其中完成文书办结的案件共计{{lp.bjCount || ''}}起，文书办结率{{lp.bjRate || ''}}%。</p>
        <!-- <p class="txt sj">路产保护管理系统本月产生各类路产赔补偿案件工单共计{{lp.totalCount || ''}}起，其中完成文书办结的案件共计{{lp.bjCount || ''}}起，文书办结率{{lp.bjRate || ''}}%，完成赔补偿缴费的案件共计{{lp.jfCount || ''}}起，案件缴费率{{lp.jfRate || ''}}%。完成路产恢复的案件共计{{lp.hfCount || ''}}起，路产恢复率{{lp.hfRate || ''}}%，路产赔补偿案件造成损失共计{{lp.totalAmount || ''}}万元，应收共计{{lp.ysAmount || ''}}万元，实收共计{{lp.ssAmount || ''}}万元，金额赔付率{{lp.pfRate || ''}}%</p> -->
        <!-- <p class="txt sj">{{ year }}年截止至{{ month }}月底，各类路产赔补偿案件工单累计{{lpTotal.totalCount || ''}}起，其中完成文书办结的案件累计{{lpTotal.bjCount || ''}}起，文书办结率{{lpTotal.bjRate || ''}}%，完成赔补偿缴费的案件累计{{lpTotal.jfCount || ''}}起，案件缴费率{{lpTotal.jfRate || ''}}%，完成路产恢复的案件累计{{lpTotal.hfCount || ''}}起，路产恢复率{{lpTotal.hfRate || ''}}%，路产赔补偿案件造成损失共计{{lpTotal.totalAmount || ''}}万元，应收共计{{lpTotal.ysAmount || ''}}万元，实收累计{{lpTotal.ssAmount|| ''}}万元，金额赔付率{{lpTotal.pfRate || ''}}%，总体路产赔补偿案件数量同比{{lpTotal.totalCountYOY>0?'增加':'减少'}}{{lpTotal.totalCountYOY || ''}}%，环比{{lpTotal.totalCountMOM>0?'增加':'减少'}}{{lpTotal.totalCountMOM || ''}}%，案件应收金额{{lpTotal.ysAmountYOY>0?'增加':'减少'}}{{lpTotal.ysAmountYOY || ''}}%，环比{{lpTotal.ysAmountMOM>0?'增加':'减少'}}{{lpTotal.ysAmountMOM || ''}}%，案件实收金额{{lpTotal.ssAmountYOY>0?'增加':'减少'}}{{lpTotal.ssAmountYOY || ''}}%，环比{{lpTotal.ssAmountMOM>0?'增加':'减少'}}{{lpTotal.ssAmountMOM || ''}}%。</p> -->
        <p class="txt sj">{{ year }}年截止至{{ month }}月底，各类路产赔补偿案件工单累计{{lpTotal.totalCount || ''}}起，其中完成文书办结的案件累计{{lpTotal.bjCount || ''}}起，文书办结率{{lpTotal.bjRate || ''}}%。</p>
        <p class="title2 sj">(一)总体情况</p>
        <div class="item">
          <p class="title3 sj">1. {{ year }}年路赔事件总体情况</p>
          <p class="txt">
            {{ year }}年度集团公司累计发生路产赔偿事件{{
          item.total1.total
        }}起，其中，高速公路管理公司年累计发生{{
            item.total1.totalCQ
          }}起，占比{{ item.total1.totalCZ }}%;经营性路段公司年累发生{{
          item.total1.totalJQ
        }}起，占比{{ item.total1.totalJZ }}%。
          </p>
      </div>
      <div class="item">
        <p class="title3 sj">2. {{ year }}年路赔收入总体情况</p>
        <p class="txt">
          全年完成路赔收入{{
        item.total2.total 
      }}万元，其中，高速公路管理公司年累计收入{{
          item.total2.totalCQ 
        }}万元，收入占比{{ item.total2.totalCZ }}%；经营性路段公司年累计收入{{
        item.total2.totalJQ 
      }}万元，收入占比{{ item.total2.totalJZ }}%。
        </p>
      </div>
      <div class="item fljcb">
        <!-- 饼图数据 -->
        <div ref="Chart1" style="width: 100%; height: 245px"></div>
        <div ref="Chart2" style="width: 100%; height: 245px"></div>
      </div>
      <p class="title2 sj">(二)各月份情况比较</p>
      <div class="item">
        <p class="title3 sj">1.{{ year }}年各月路赔事件情况.</p>
        <p class="txt">
          全年月平均发生路赔事件{{
        item.total3.totalPJ | formatIsPJ
      }}起，其中，<span v-if="item.total3CList && item.total3CList.length >= 1">{{ item.total3CList[0].time
            }}</span>月份路赔事件发生情况最高，共<span v-if="item.total3CList && item.total3CList.length >= 1">{{
        item.total3CList[0].totalCount }}</span>起，其次是<span
            v-if="item.total3CList && item.total3CList.length >= 1">{{
        item.total3CList[1].time }}</span>月份<span v-if="item.total3CList && item.total3CList.length >= 1">{{
        item.total3CList[1].totalCount ? item.total3CList[1].totalCount : 0
      }}</span>起。整体趋势呈向减少。
        </p>
      </div>
      <div class="item fljcc">
        <!-- 柱图数据 -->
        <div ref="Chart3" style="height: 314px; width: 100%"></div>
      </div>
      <div class="item">
        <p class="title3 sj">2.{{ year }}年各月路赔收入情况.</p>
        <p class="txt">
          全年月平均收入{{ item.total4.totalPJ  }}万元，其中，<span
            v-if="item.total3JList && item.total3JList.length >= 1">{{ item.total3JList[0].time }}</span>月份收入最高,
          .共计<span v-if="item.total3JList && item.total3JList.length >= 1">{{ item.total3JList[0].totalAmount 
            }}</span>万元，较去年同期增长30%。
        </p>
      </div>
      <div class="item fljcc">
        <!-- 柱图数据 -->
        <div ref="Chart4" style="height: 314px; width: 100%"></div>
      </div>
      <p class="title2 sj">(三)各公司情况比较</p>
      <div class="item">
        <p class="title3 sj">1.各公司路赔事件情况比较.</p>
        <p class="txt">
          {{ year }}年发生路赔事件最多的公司分别是:
          <span v-for="(item, index) in item.total4zCList" :key="(index + Math.random() * 100) * Math.random() * 100">{{
        item.orgName }}，共{{
        item.totalCount ? item.totalCount : 0
      }}起；</span>
          经营性路段公司中发生路赔事件最多的公司主要集中在交投集团辖区路段,分别是：
          <span v-for="(item, index) in item.total4CList" :key="(index + Math.random() * 100) * Math.random() * 100">{{
        item.orgName }}，共{{
        item.totalCount ? item.totalCount : 0
      }}起；</span>
        </p>
      </div>
      <div class="item fljcb">
        <!-- 柱图数据 -->
        <div style="width: 100%; text-align: center">
          <p>高速公路管理公司路赔事件情况</p>
          <div ref="Chart5" style="height: 314px; width: 100%"></div>
        </div>
        <div style="width: 100%; text-align: center">
          <p>经营性路段公司路赔事件情况</p>
          <div ref="Chart6" style="height: 314px; width: 100%"></div>
        </div>
      </div>
      <div class="item">
        <p class="title3 sj">2.各公司路赔收入情况比较.</p>
        <p class="txt">
          {{ year }}年路赔收入排名前三的公司分别是：
          <span v-for="(item, index) in item.total4zJList" :key="(index + Math.random() * 100) * Math.random() * 100">{{
        item.orgName }}，共计{{
        item.totalAmount 
      }}万元。</span>
          经营性路段公司中，收入最多的是<span v-if="item.total4JList && item.total4JList.length >= 1">{{ item.total4JList[0].orgName
            }}</span><span v-if="item.total4JList && item.total4JList.length >= 1">，共{{
        item.total4JList[0].totalAmount
          ? item.total4JList[0].totalAmount 
          : 0
      }}万元。</span>
        </p>
      </div>
      <div class="item fljcb">
        <!-- 柱图数据 -->
        <div style="width: 100%; text-align: center">
          <p>高速公路管理公司路赔收入情况<br />(单位：万元)</p>
          <div ref="Chart7" style="height: 314px; width: 100%"></div>
        </div>
        <div style="width: 100%; text-align: center">
          <p>经营性路段公司路赔收入情况<br />(单位：万元)</p>
          <div ref="Chart8" style="height: 314px; width: 100%"></div>
        </div>
      </div>

      </div>
      <!-- 涉路施工 -->
      <div v-show="typeDept && typeDept.split(',').includes('2')">
        <p class="title1 sj">
          {{ year }} 年涉路施工赔补偿收入情况
        </p>
        <p class="txt sj">本月涉路施工项目共有{{sl.totalCount}}起，同比{{sl.totalCountYOY>0?"上涨":'下降'}}{{sl.totalCountYOY}}%，环比{{sl.totalCountMOM>0?"上涨":'下降'}}{{sl.totalCountMOM}}%。其中，{{sl.bjCount}}起已办结项目，{{sl.wcCount}}起已完成项目，{{sl.blzCount}}起办理中的项目。</p>
        <p class="title2 sj">(一)总体情况</p>
        <div class="item">
          <p class="title3 sj">1.{{ year }}年涉路施工项目总体情况.</p>
          <p class="txt">
            {{ year }}年度集团公司办理涉路施工项目{{
          item.total5.total
        }}起，其中，涉及高速公路管理公司项目累计办理{{
            item.total5.totalCQ
          }}起，占比{{ item.total5.totalCZ }}%；涉及经营性路段公司项目累计办理{{
          item.total5.totalJQ
        }}起，占比{{ item.total5.totalJZ }}%。
          </p>
        </div>
        <div class="item fljcc">
          <!-- 饼图数据 -->
          <div ref="Chart9" style="width: 100%; height: 245px"></div>
        </div>
        <div class="item">
          <p class="title3 sj">2.涉路施工项目类型情况.</p>
          <p class="txt">
            {{ year }}年度集团公司办理的{{
          item.total7.total
        }}起涉路施工项目中，<span v-for="(item, index) in item.total7List"
              :key="(index + Math.random() * 100) * Math.random() * 100">{{
          item.type }}，共{{
          item.totalCount ? item.totalCount : 0
        }}起，占比{{ item.countRatio ? item.countRatio : 0 }}%。</span>
          </p>
        </div>
        <div class="item fljcc">
          <!-- 饼图数据 -->
          <div ref="Chart10" style="width: 100%; height: 245px"></div>
        </div>
        <div class="item">
          <p class="title3 sj">3.{{ year }}年涉路施工收入总体情况.</p>
          <p class="txt">
            {{ year }}年度集团公司累计完成涉路施工赔补偿收入{{
          item.total6.total 
        }}万元，是{{
            year - 1
          }}年的6.68倍。其中，管理公司累计收入{{
            item.total6.totalCQ 
          }}万元，占比{{ item.total6.totalCZ }}%;经营性公司累计收入{{
          item.total6.totalJQ 
        }}万元，占比{{ item.total6.totalJZ }}%。
          </p>
        </div>
        <div class="item fljcc">
          <!-- 饼图数据 -->
          <div ref="Chart11" style="width: 100%; height: 245px"></div>
        </div>
        <p class="title2 sj">(二)各月比较情况</p>
        <div class="item">
          <!-- <p class="title3">3.{{ year }}年涉路施工收入总体情况.</p> -->
          <p class="txt">
            <!-- 7月份集团公司印发《关于涉路施工项目赔(补)偿计费标准的指导意见》，明确了4类赔补偿计费标准后，月均赔补偿收入较出台前增长36%。 -->
          </p>
        </div>
        <div class="item fljcc">
          <!-- 图数据 -->
          <div style="width: 100%; text-align: center">
            <p>
              {{ year }}年各月涉路施工赔补偿收入情况<br />(单位：万元)
            </p>
            <div ref="Chart12" style="height: 314px; width: 100%"></div>
          </div>
        </div>
        <p class="title2 sj">(三)各公司比较情况</p>
        <div class="item">
          <p class="title3 sj">
            1.{{ year }}年各公司涉路施工项目办理情况比较.
          </p>
          <p class="txt">
            全年涉及办理涉路施工项目的公司共有{{ item.total8.total }}家。其中{{
          item.total8.totalGS
        }}家高速公路管理公司、{{
            item.total8.totalJS
          }}家经营性路段办理涉路施工项目。办理涉路施工项目最多的公司分别为
            <span v-for="(item, index) in item.total8.PXList"
              :key="(index + Math.random() * 100) * Math.random() * 100">,{{
          item.orgName }}</span>。
          </p>
        </div>
        <div class="item fljcc">
          <!-- 图数据 -->
          <div style="width: 100%; text-align: center">
            <p>{{ year }}年各公司涉路施工项目办理情况</p>
            <div ref="Chart13" style="height: 314px; width: 100%"></div>
          </div>
        </div>
        <div class="item">
          <p class="title3 sj">
            2.{{ year }}年各公司涉路施工收入情况比较.
          </p>
          <p class="txt">
            {{ year }}年涉路施工赔补偿收入排名前三的公司分别是：<span v-for="(item, index) in item.total8.SRList"
              :key="(index + Math.random() * 100) * Math.random() * 100">{{ item.orgName }}，共计{{
          item.totalAmount 
        }}万元.</span>。部分公司因涉及项目赔补偿费用正在协商中，暂未收取相关赔补偿费用。
          </p>
        </div>
        <div class="item fljcc">
          <!-- 图数据 -->
          <div style="width: 100%; text-align: center">
            <p>{{ year }}年各公司涉路施工配补偿收入情况</p>
            <div ref="Chart14" style="height: 314px; width: 100%"></div>
          </div>
        </div>
      </div>


    </div>
  </div>
</template>

<script>
import { reqCompanyReport, reqAnnualTotal } from "@/api/common.js";
import moment from "moment";
import pdf from "vue-pdf";
import ChartBarCount from "./ChartBarCount";
import ChartBarAmount from "./ChartBarAmount";
import ChartBar from "./ChartBar";
export default {
  components: {
    pdf,
  },
  data() {
    return {
      loading:false,
      formInline: { 
        year: moment(new Date()).format("YYYY"),
        month:null,
        typeDept:null
      },
      year:moment(new Date()).format("YYYY"),
      month:moment(new Date()).format("MM"),
      typeDept:'1,2,3,4',
      currentPage: 1, // pdf文件页码
      pageCount: 15, // pdf文件总页数
      src: "/public/2022cwbg.pdf", // pdf文件地址
      item: {
        total1: {
          total: 0,
          totalCQ: 0,
          totalCZ: "0",
          totalJQ: 0,
          totalJZ: "0",
        },
        total2: {
          total: 0,
          totalCQ: 0,
          totalCZ: "0",
          totalJQ: 0,
          totalJZ: "0",
        },
        total3: {
          totalPJ: 0,
          totalYG: 0,
        },
        total4: {
          totalPJ: 0,
          totalYG: 0,
        },
        total5: {
          total: 0,
          totalCQ: 0,
          totalCZ: "0",
          totalJQ: 0,
          totalJZ: "0",
        },
        total6: {
          total: 0,
          totalCQ: 0,
          totalCZ: "0",
          totalJQ: 0,
          totalJZ: "0",
        },
        total7: {
          total: 0,
        },
        total8: {
          total: 0,
          totalGS: 0,
          totalJS: 0,
          PXList: [],
          SRList: [],
        },
        total9: {
          total: 0,
          totalGS: 0,
          totalGZ: 0,
          totalJS: 0,
          totalJZ: 0,
        },
        total10: {
          totalPJ: 0,
          totalList: [],
        },
        total11: {
          totalPJ: 0,
          totalList: [],
          totalHBList: [],
        },
        total3CList: [],
        total3JList: [],
        total4CList: [],
        total4zCList: [],
        total4JList: [],
        total4zJList: [],
        total7List: [],
      },
      topObj: {},
      dept:{},
      total:{},
      summary:{},
      xc:{
        topThreeName:[],
        topThreeRatio:[],
        bottomThreeName:[],
        bottomThreeRatio:[]
      },
      qz:{},
      lp:{},
      lpTotal:{},
      sl:{},
      monthList:[
        {
          label:'一月',
          value:'01'
        },
        {
          label:'二月',
          value:'02'
        },
        {
          label:'三月',
          value:'03'
        },
        {
          label:'四月',
          value:'04'
        },
        {
          label:'五月',
          value:'05'
        },
        {
          label:'六月',
          value:'06'
        },
        {
          label:'七月',
          value:'07'
        },
        {
          label:'八月',
          value:'08'
        },
        {
          label:'九月',
          value:'09'
        },
          {
          label:'十月',
          value:'10'
        },
        {
          label:'十一月',
          value:'11'
        },
        {
          label:'十二月',
          value:'12'
        },
      ],
      typeList:[
        {
          label:'路网巡查',
          value:'4'
        },
        {
          label:'清障救援',
          value:'3'
        },
        {
          label:'路产赔补偿',
          value:'1'
        },
        {
          label:'涉路施工',
          value:'2'
        },
      ]
    };
  },
  created() {
    // this.src = pdf.createLoadingTask("/public/2022cwbg.pdf");
  },
  mounted() { 
    this.searchData()
  },
  filters: {
    formatSum(e) {
      if (!e) return 0;
      return e / 10000;
    },
    formatIsPJ(e) {
      return e >= 1 ? e : "不足1";
    },
  },
  methods: {
    clearMonth(){
      this.formInline.month = null
      this.month = moment(new Date()).format("MM")
    },
    // 业务类型修改
    changeTypeDept(e){
      this.formInline.typeDept = String(e)
      // this.typeDept = String(e)
    },
    clearTypeDept(){
      this.formInline.typeDept = null
    },
    // 月份修改
    changeMonth(e){
      let obj = this.monthList.find(i =>i.value == e)
      this.formInline.month = obj.value
    },
    // 搜索
    async searchData(){
      this.loading = true
     await this.getData();
     await this.getData2();
      this.year = this.formInline.year
      if(this.formInline.month) this.month = this.formInline.month
      if(this.formInline.typeDept){
        this.typeDept = this.formInline.typeDept
      }else{
        this.typeDept = '1,2,3,4'
      }
      setTimeout(()=>{
        this.loading = false
      },500)
    },
    async getData2() {
      const obj = {};
      if(this.formInline.year && !this.formInline.month){
        obj.timeType = 'YEAR',
        obj.statDateStr = this.formInline.year

      }else if(this.formInline.year && this.formInline.month){
        obj.timeType = 'MONTH',
        obj.statDateStr = this.formInline.year+'-'+this.formInline.month
      }

      const res = await reqAnnualTotal(obj);
      this.topObj = res.data;
      const {dept,summary,xc,qz,lp,lpTotal,sl,total} = res.data
      this.dept = dept
      this.summary = summary
      // 巡查前三
      xc.topThreeName = []
      xc.topThreeRatio = []
      // 巡查后三
      xc.bottomThreeName = []
      xc.bottomThreeRatio = []
      xc.top3Companys.map((item)=>{
        xc.topThreeName.push(item.name)
        xc.topThreeRatio.push(item.ratio+'%')
      })
      xc.last3Companys.map((item)=>{
        xc.bottomThreeName.push(item.name)
        xc.bottomThreeRatio.push(item.ratio+'%')
      })
      this.xc = xc
      this.qz = qz
      this.lp = lp
      this.lpTotal = lpTotal
      this.sl = sl
      this.total = total
    },
    async getData() {
      const obj = {};
      if(this.formInline.year && !this.formInline.month){
        obj.timeType = 'YEAR',
        obj.statDateStr = this.formInline.year
      }else if(this.formInline.year && this.formInline.month){
        obj.timeType = 'MONTH',
        obj.statDateStr = this.formInline.year+'-'+this.formInline.month
      }

      const res = await reqCompanyReport(obj);
      // this.$nextTick(()=>{
      //     this.setData1(res);
      //     this.setData2(res);
      //     this.setData3(res);
      //     this.setData4(res);
      //     this.setData5(res);
      //     this.setData6(res);
      //     this.setData7(res);
      //     this.setData8(res);
      //     this.setData9(res);
      //     this.setData10(res);
      // })
      setTimeout(()=>{
          this.setData1(res);
          this.setData2(res);
          this.setData3(res);
          this.setData4(res);
          this.setData5(res);
          this.setData6(res);
          this.setData7(res);
          this.setData8(res);
          this.setData9(res);
          this.setData10(res);
      },500)
    },
    setData10(res) {
      const { qzjyOrgList } = res.data;
      let ls1 = qzjyOrgList || [],
        ls1s = [],
        ls2s = [],
        ls1gs = [],
        ls2gs = [];

      if (!ls1.经营性路段) {
        ls1.经营性路段 = [
          {
            orgName: "",
            orgType: "",
            totalAmount: 0,
            totalAmountRatio: 0,
            totalCount: 0,
            totalCountRatio: 0,
          },
        ];
      }
      let arr = JSON.parse(JSON.stringify(qzjyOrgList));

      // let arr2 = arr.经营性路段.sort(this.compare("totalAmount")).slice(0, 1);
      let arr2 = arr.经营性路段.sort((a,b) =>b.totalAmount - a.totalAmount).slice(0, 1);
      if (arr.经营性路段) {
        arr.还贷性路段 = arr.还贷性路段 || [{}]
        let hb = arr.经营性路段.concat(arr.还贷性路段);
        // let hbA = hb.sort(this.compare("totalAmount")).slice(0, 3);
        let hbA = hb.sort((a,b) =>b.totalAmount - a.totalAmount).slice(0, 3);
        this.item.total11.totalHBList = hbA;
        this.item.total11.totalList = arr2;
      }


      if (ls1.经营性路段) {
        for (let i = 0; i < ls1.经营性路段.length; i++) {
          let obj2 = {};
          obj2.value = parseFloat(ls1.经营性路段[i].totalAmount) ;
          obj2.name = ls1.经营性路段[i].orgName;
          ls2s.push(obj2);
        }
      }

      if (ls1.还贷性路段) {
        for (let i = 0; i < ls1.还贷性路段.length; i++) {
          let obj2 = {};
          obj2.value = parseFloat(ls1.还贷性路段[i].totalAmount) ;
          obj2.name = ls1.还贷性路段[i].orgName;
          ls2gs.push(obj2);
        }
      }

      ChartBar.init(this.$refs["Chart17"]);
      ChartBar.show(ls2gs);
      ChartBar.init(this.$refs["Chart18"]);
      ChartBar.show(ls2s);
    },
    setData9(res) {
      const { qzjyTimeList } = res.data;
      let ls1 = qzjyTimeList || [],
        ls2s = [];
      let arr = JSON.parse(JSON.stringify(qzjyTimeList));
      // let arr2 = arr.sort(this.compare("totalAmount"));
      let arr2 = arr.sort((a,b) =>b.totalAmount - a.totalAmount);
      let sumA = 0;
      this.item.total10.totalList = arr2;
      for (let i = 0; i < ls1.length; i++) {
        sumA += Number(ls1[i].totalAmount);
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount);
        if(this.formInline.month){
          obj2.name = ls1[i].time + "日";
        }else{
          obj2.name = ls1[i].time + "月";
        }
        ls2s.push(obj2);
      }
      this.item.total10.totalPJ = (sumA / ls1.length).toFixed(6);
      ChartBar.init(this.$refs["Chart16"]);
      ChartBar.show(ls2s);
    },
    setData8(res) {
      this.item.total9.total = 0
      this.item.total9.totalGS = 0
      this.item.total9.totalGZ = 0
      this.item.total9.totalJS = 0
      this.item.total9.totalJZ = 0
      const { qzjyOrgTypeList } = res.data;
      let ls1 = qzjyOrgTypeList || [],
        ls1s = [],
        ls2s = [];

      for (let i = 0; i < ls1.length; i++) {
        this.item.total9.total += Number(ls1[i].totalAmount);

        if (ls1[i].orgType == "还贷性路段") {
          this.item.total9.totalGS += Number(ls1[i].totalAmount);
          this.item.total9.totalGZ += Number(ls1[i].totalAmountRatio);
        }
        if (ls1[i].orgType == "经营性路段") {
          this.item.total9.totalJS += Number(ls1[i].totalAmount);
          this.item.total9.totalJZ += Number(ls1[i].totalAmountRatio);
        }
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount);
        obj2.name = ls1[i].orgType;
        ls2s.push(obj2);
      }
      ChartBarAmount.init(this.$refs["Chart15"]);
      ChartBarAmount.show(ls2s);
    },
    setData7(res) {
      this.item.total8.total = 0
      this.item.total8.totalGS = 0
      this.item.total8.totalJS = 0
      const { slsgOrgList } = res.data;
      let ls1 = slsgOrgList || [],
        ls1s = [],
        ls2s = [];

      let arr = JSON.parse(JSON.stringify(slsgOrgList));
      // let arr1 = arr.sort(this.compare("totalCount"));
      let arr1 = arr.sort((a,b) =>b.totalCount - a.totalCount).slice(0,3)
      // let arr2 = arr.sort(this.compare("totalAmount"));
      let arr2 = arr.sort((a,b) =>b.totalAmount - a.totalAmount).slice(0,3)
      this.item.total8.PXList = arr1;
      this.item.total8.SRList = arr2;

      for (let i = 0; i < ls1.length; i++) {
        this.item.total8.total += Number(ls1[i].totalCount);

        if (ls1[i].orgType == "还贷性路段") {
          this.item.total8.totalGS += Number(ls1[i].totalCount);
        }
        if (ls1[i].orgType == "经营性路段") {
          this.item.total8.totalJS += Number(ls1[i].totalCount);
        }

        let obj = {};
        obj.value = ls1[i].totalCount;
        obj.name = ls1[i].orgName;
        ls1s.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount);
        obj2.name = ls1[i].orgName;
        ls2s.push(obj2);
      }
      ChartBar.init(this.$refs["Chart13"]);
      ChartBar.show(ls1s);
      ChartBar.init(this.$refs["Chart14"]);
      ChartBar.show(ls2s);
    },
    setData6(res) {
      const { slsgTimeList } = res.data;
      let ls1 = slsgTimeList || [],
        ls1s = [];
      for (let i = 0; i < ls1.length; i++) {
        let obj = {};
        obj.value = parseFloat(ls1[i].totalAmount);
        if(this.formInline.month){
          obj.name = ls1[i].time + "日";
        }else{
          obj.name = ls1[i].time + "月";
        }
        ls1s.push(obj);
      }
      ChartBar.init(this.$refs["Chart12"]);
      ChartBar.show(ls1s);
    },
    setData5(res) {
      this.item.total7.total = 0
      const { slsgTypeList } = res.data;
      let ls1 = slsgTypeList || [],
        ls1s = [];
      for (let i = 0; i < ls1.length; i++) {
        this.item.total7.total += Number(ls1[i].totalCount);
        let obj = {};
        obj.value = parseFloat(ls1[i].totalCount);
        obj.name = ls1[i].type;
        ls1s.push(obj);
      }
      ChartBarCount.init(this.$refs["Chart10"]);
      ChartBarCount.show(ls1s);
      this.item.total7List = slsgTypeList;
    },
    setData4(res) {
      this.item.total5.total = 0
      this.item.total6.total = 0
      const { slsgOrgTypeList } = res.data;
      let ls1 = slsgOrgTypeList || [],
        ls1s = [],
        ls2s = [];
      for (let i = 0; i < ls1.length; i++) {
        this.item.total5.total += Number(ls1[i].totalCount);
        this.item.total6.total += Number(ls1[i].totalAmount);

        if (ls1[i].orgType == "经营性路段") {
          this.item.total6.totalJQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total6.totalJZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0`;
        }
        if (ls1[i].orgType == "还贷性路段") {
          this.item.total6.totalCQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total6.totalCZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0`;
        }
        if (ls1[i].orgType == "经营性路段") {
          this.item.total5.totalJQ = ls1[i].totalCount ? ls1[i].totalCount : 0;
          this.item.total5.totalJZ = ls1[i].totalCountRatio
            ? ls1[i].totalCountRatio
            : `0`;
        }
        if (ls1[i].orgType == "还贷性路段") {
          this.item.total5.totalCQ = ls1[i].totalCount ? ls1[i].totalCount : 0;
          this.item.total5.totalCZ = ls1[i].totalCountRatio
            ? ls1[i].totalCountRatio
            : `0`;
        }

        let obj = {};
        obj.value = parseFloat(ls1[i].totalCount);
        obj.name = ls1[i].orgType;
        ls1s.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount) ;
        obj2.name = ls1[i].orgType;
        ls2s.push(obj2);
      }
      ChartBarCount.init(this.$refs["Chart9"]);
      ChartBarCount.show(ls1s);
      ChartBarAmount.init(this.$refs["Chart11"]);
      ChartBarAmount.show(ls2s);
    },
    setData3(res) {
      const { pbcOrgList } = res.data;
      let ls1 = pbcOrgList || [],
        ls1s = [],
        ls2s = [],
        ls1gs = [],
        ls2gs = [];
      let arr = JSON.parse(JSON.stringify(pbcOrgList));
      if (arr.经营性路段) {
        // let arr1 = arr.经营性路段.sort(this.compare("totalCount"));
        let arr1 = arr.经营性路段.sort((a,b) =>b.totalCount - a.totalCount);
        this.item.total4CList = arr1;
      }
      if (arr.经营性路段) {
        // let arr2 = arr.经营性路段.sort(this.compare("totalAmount"));
        let arr2 = arr.经营性路段.sort((a,b) =>b.totalAmount - a.totalAmount);
        this.item.total4JList = arr2;
      }
      arr.还贷性路段 = arr.还贷性路段 || [{}]
      if (arr.经营性路段) {
        let hb = arr.经营性路段.concat(arr.还贷性路段);
        let hbA = hb.sort((a, b) => b.totalAmount - a.totalAmount).slice(0, 3);
        let hbC = hb.sort((a, b) => b.totalCount - a.totalCount).slice(0, 3);
        this.item.total4zCList = hbC;
        this.item.total4zJList = hbA;
      }
      if (ls1.经营性路段) {
        for (let i = 0; i < ls1.经营性路段.length; i++) {
          let obj = {};
          obj.value = parseFloat(ls1.经营性路段[i].totalCount);
          obj.name = ls1.经营性路段[i].orgName;
          ls1s.push(obj);
          let obj2 = {};
          obj2.value = parseFloat(ls1.经营性路段[i].totalAmount) ;
          obj2.name = ls1.经营性路段[i].orgName;
          ls2s.push(obj2);
        }
      }
      if (ls1.还贷性路段) {
        for (let i = 0; i < ls1.还贷性路段.length; i++) {
          let obj = {};
          obj.value = parseFloat(ls1.还贷性路段[i].totalCount);
          obj.name = ls1.还贷性路段[i].orgName;
          ls1gs.push(obj);
          let obj2 = {};
          obj2.value = parseFloat(ls1.还贷性路段[i].totalAmount) ;
          obj2.name = ls1.还贷性路段[i].orgName;
          ls2gs.push(obj2);
        }
      }
      ChartBar.init(this.$refs["Chart5"]);
      ChartBar.show(ls1gs);
      ChartBar.init(this.$refs["Chart6"]);
      ChartBar.show(ls1s);
      ChartBar.init(this.$refs["Chart7"]);
      ChartBar.show(ls2gs);
      ChartBar.init(this.$refs["Chart8"]);
      ChartBar.show(ls2s);
    },
    setData2(res) {
      const { pbcTimeList } = res.data;
      let ls1 = pbcTimeList || [],
        ls1s = [],
        ls2s = [];
      let arr = JSON.parse(JSON.stringify(pbcTimeList));
      // let arr1 = arr.sort(this.compare("totalCount"));
      let arr1 =  arr.sort((a, b) => b.totalCount - a.totalCount)
      // let arr2 = arr.sort(this.compare("totalAmount"));
      let arr2 =  arr.sort((a, b) => b.totalAmount - a.totalAmount)
      let sumC = 0;
      let sumA = 0;
      this.item.total3CList = arr1;
      this.item.total3JList = arr2;
      for (let i = 0; i < ls1.length; i++) {
        sumC += Number(ls1[i].totalCount);
        sumA += Number(ls1[i].totalAmount);
        let obj = {};
        obj.value = parseFloat(ls1[i].totalCount);
        if(this.formInline.month){
          obj.name = ls1[i].time + "日";
        }else{
          obj.name = ls1[i].time + "月";
        }
        ls1s.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount);
        if(this.formInline.month){
          obj2.name = ls1[i].time + "日";
        }else{
          obj2.name = ls1[i].time + "月";
        }
        ls2s.push(obj2);
      }
      this.item.total3.totalPJ = (sumC / ls1.length).toFixed(0);
      this.item.total4.totalPJ = (sumA / ls1.length).toFixed(6);
      ChartBar.init(this.$refs["Chart3"]);
      ChartBar.show(ls1s);
      ChartBar.init(this.$refs["Chart4"]);
      ChartBar.show(ls2s);
    },
    setData1(res) {
      this.item.total1.total = 0
      this.item.total2.total = 0
      const { pbcOrgTypeList } = res.data;
      let ls1 = pbcOrgTypeList || [],
        ls1s = [],
        ls2s = [];
      for (let i = 0; i < ls1.length; i++) {
        this.item.total1.total += Number(ls1[i].totalCount);
        this.item.total2.total += Number(ls1[i].totalAmount);

        if (ls1[i].orgType == "经营性路段") {
          this.item.total2.totalJQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total2.totalJZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0%`;
        }
        if (ls1[i].orgType == "还贷性路段") {
          this.item.total2.totalCQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total2.totalCZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0%`;
        }
        if (ls1[i].orgType == "经营性路段") {
          this.item.total1.totalJQ = ls1[i].totalCount ? ls1[i].totalCount : 0;
          this.item.total1.totalJZ = ls1[i].totalCountRatio
            ? ls1[i].totalCountRatio
            : `0%`;
        }
        if (ls1[i].orgType == "还贷性路段") {
          this.item.total1.totalCQ = ls1[i].totalCount ? ls1[i].totalCount : 0;
          this.item.total1.totalCZ = ls1[i].totalCountRatio
            ? ls1[i].totalCountRatio
            : `0%`;
        }

        let obj = {};
        obj.value = parseFloat(ls1[i].totalCount);
        obj.name = ls1[i].orgType;
        ls1s.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount);
        obj2.name = ls1[i].orgType;
        ls2s.push(obj2);
      }
      this.item.total2.total = this.item.total2.total.toFixed(6)
      ChartBarCount.init(this.$refs["Chart1"]);
      ChartBarCount.show(ls1s);
      ChartBarAmount.init(this.$refs["Chart2"]);
      ChartBarAmount.show(ls2s);
    },
    compare(prop) {
      return function (obj1, obj2) {
        var val1 = obj1[prop];
        var val2 = obj2[prop];
        if (val1 > val2) {
          return -1;
        } else if (val1 < val2) {
          return 1;
        } else {
          return 0;
        }
      };
    },
    loadPdfHandler(e) {
      this.currentPage = 1; // 加载的时候先加载第一页
    },
  },
};
</script>

<style lang="scss" scoped>
.r_info {
  padding: 20px;
  // line-height: 2;

  .title1 {
    font-size: 24px;
    font-weight: bold;
  }

  .title2 {
    font-size: 20px;
    font-weight: bold;
  }

  .title3 {
    font-size: 16px;
    font-weight: bold;
  }

  .item+.item {
    margin-top: 40px;
  }

  .txt {
    font-size: 14px;
  }

  .sj {
    text-indent: 24px;
  }

  .fljcc {
    display: flex;
    justify-content: center;
  }

  .fljcb {
    display: flex;
    justify-content: space-between;
  }
}
</style>