<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="年份" prop=""> </el-form-item>
        <el-date-picker
          v-model="formInline.value"
          type="year"
          placeholder="选择年"
          value-format="yyyy"
        >
        </el-date-picker>
        <el-form-item style="margin-left: 10px">
          <el-button @click="getData" type="primary">查询</el-button>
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
    <div class="r_info">
      <p class="txt sj">
        {{
          formInline.value
        }}年，集团公司路赔、清障、涉路施工赔补偿三项收入共计{{
          topObj.yearTotalAmount | formatSum
        }}万元，同比增长{{
          topObj.yearRatio
        }}%。其中，路赔收入基本与上一年度持平;清障收入累计{{
          topObj.qzjyTotalAmount | formatSum
        }}万元，是{{ formInline.value - 1 }}年的{{  
          topObj.qzjyMultiple
        }}倍；涉路施工收入{{
          topObj.slsgTotalAmount | formatSum
        }}万元，是{{ formInline.value - 1 }}年的{{
          topObj.slsgMultiple
        }}倍；赔补偿收入{{
          topObj.pbcTotalAmount | formatSum
        }}万元，是{{ formInline.value - 1 }}年的{{
          topObj.pbcMultiple
        }}倍。现将各项具体情况分析如下:
      </p>
      <p class="title1 sj">一、{{ formInline.value }} 年路赔收入情况</p>
      <p class="title2 sj">(一)总体情况</p>
      <div class="item">
        <p class="title3 sj">1. {{ formInline.value }}年路赔事件总体情况</p>
        <p class="txt">
          {{ formInline.value }}年度集团公司累计发生路产赔偿事件{{
            item.total1.total
          }}起，其中，高速公路管理公司年累计发生{{
            item.total1.totalCQ
          }}起，占比{{ item.total1.totalCZ }}%;经营性路段公司年累发生{{
            item.total1.totalJQ
          }}起，占比{{ item.total1.totalJZ }}%。
        </p>
      </div>
      <div class="item">
        <p class="title3 sj">2. {{ formInline.value }}年路赔收入总体情况</p>
        <p class="txt">
          全年完成路赔收入{{
            item.total2.total | formatSum
          }}万元，其中，高速公路管理公司年累计收入{{
            item.total2.totalCQ | formatSum
          }}万元，收入占比{{ item.total2.totalCZ }}%；经营性路段公司年累计收入{{
            item.total2.totalJQ | formatSum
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
        <p class="title3 sj">1.{{ formInline.value }}年各月路赔事件情况.</p>
        <p class="txt">
          全年月平均发生路赔事件{{
            item.total3.totalPJ | formatIsPJ
          }}起，其中，<span
            v-if="item.total3CList && item.total3CList.length >= 1"
            >{{ item.total3CList[0].time }}</span
          >月份路赔事件发生情况最高，共<span
            v-if="item.total3CList && item.total3CList.length >= 1"
            >{{ item.total3CList[0].totalCount }}</span
          >起，其次是<span
            v-if="item.total3CList && item.total3CList.length >= 1"
            >{{ item.total3CList[1].time }}</span
          >月份<span v-if="item.total3CList && item.total3CList.length >= 1">{{
            item.total3CList[1].totalCount ? item.total3CList[1].totalCount : 0
          }}</span
          >起。整体趋势呈向减少。
        </p>
      </div>
      <div class="item fljcc">
        <!-- 柱图数据 -->
        <div ref="Chart3" style="height: 314px; width: 100%"></div>
      </div>
      <div class="item">
        <p class="title3 sj">2.{{ formInline.value }}年各月路赔收入情况.</p>
        <p class="txt">
          全年月平均收入{{ item.total4.totalPJ | formatSum }}万元，其中，<span
            v-if="item.total3JList && item.total3JList.length >= 1"
            >{{ item.total3JList[0].time }}</span
          >月份收入最高, .共计<span
            v-if="item.total3JList && item.total3JList.length >= 1"
            >{{ item.total3JList[0].totalAmount | formatSum }}</span
          >万元，较去年同期增长30%。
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
          {{ formInline.value }}年发生路赔事件最多的公司分别是:
          <span
            v-for="(item, index) in item.total4zCList"
            :key="index"
            >{{ item.orgName }}，共{{
              item.totalCount?item.totalCount:0
            }}起；</span
          >
          经营性路段公司中发生路赔事件最多的公司主要集中在交投集团辖区路段,分别是：
          <span
            v-for="(item, index) in item.total4CList"
            :key="index"
            >{{ item.orgName }}，共{{
              item.totalCount?item.totalCount:0
            }}起；</span
          >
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
          {{ formInline.value }}年路赔收入排名前三的公司分别是：
          <span
            v-for="(item, index) in item.total4zJList"
            :key="index"
            >{{ item.orgName }}，共计{{
              item.totalAmount | formatSum
            }}万元。</span
          >
          经营性路段公司中，收入最多的是<span
            v-if="item.total4JList && item.total4JList.length >= 1"
            >{{ item.total4JList[0].orgName }}</span
          ><span v-if="item.total4JList && item.total4JList.length >= 1"
            >，共{{
              item.total4JList[0].totalAmount
                ? item.total4JList[0].totalAmount / 10000
                : 0
            }}万元。</span
          >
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
      <p class="title1 sj">
        二、{{ formInline.value }} 年涉路施工赔补偿收入情况
      </p>
      <p class="title2 sj">(一)总体情况</p>
      <div class="item">
        <p class="title3 sj">1.{{ formInline.value }}年涉路施工项目总体情况.</p>
        <p class="txt">
          {{ formInline.value }}年度集团公司办理涉路施工项目{{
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
          {{ formInline.value }}年度集团公司办理的{{
            item.total7.total
          }}起涉路施工项目中，<span
            v-for="(item, index) in item.total7List"
            :key="index"
            >{{ item.type }}，共{{
              item.totalCount ? item.totalCount : 0
            }}起，占比{{ item.countRatio ? item.countRatio : 0 }}%。</span
          >
        </p>
      </div>
      <div class="item fljcc">
        <!-- 饼图数据 -->
        <div ref="Chart10" style="width: 100%; height: 245px"></div>
      </div>
      <div class="item">
        <p class="title3 sj">3.{{ formInline.value }}年涉路施工收入总体情况.</p>
        <p class="txt">
          {{ formInline.value }}年度集团公司累计完成涉路施工赔补偿收入{{
            item.total6.total | formatSum
          }}万元，是{{
            formInline.value - 1
          }}年的6.68倍。其中，管理公司累计收入{{
            item.total6.totalCQ | formatSum
          }}万元，占比{{ item.total6.totalCZ }}%;经营性公司累计收入{{
            item.total6.totalJQ | formatSum
          }}万元，占比{{ item.total6.totalJZ }}%。
        </p>
      </div>
      <div class="item fljcc">
        <!-- 饼图数据 -->
        <div ref="Chart11" style="width: 100%; height: 245px"></div>
      </div>
      <p class="title2 sj">(二)各月比较情况</p>
      <div class="item">
        <!-- <p class="title3">3.{{ formInline.value }}年涉路施工收入总体情况.</p> -->
        <p class="txt">
          <!-- 7月份集团公司印发《关于涉路施工项目赔(补)偿计费标准的指导意见》，明确了4类赔补偿计费标准后，月均赔补偿收入较出台前增长36%。 -->
        </p>
      </div>
      <div class="item fljcc">
        <!-- 图数据 -->
        <div style="width: 100%; text-align: center">
          <p>
            {{ formInline.value }}年各月涉路施工赔补偿收入情况<br />(单位：万元)
          </p>
          <div ref="Chart12" style="height: 314px; width: 100%"></div>
        </div>
      </div>
      <p class="title2 sj">(三)各公司比较情况</p>
      <div class="item">
        <p class="title3 sj">
          1.{{ formInline.value }}年各公司涉路施工项目办理情况比较.
        </p>
        <p class="txt">
          全年涉及办理涉路施工项目的公司共有{{ item.total8.total }}家。其中{{
            item.total8.totalGS
          }}家高速公路管理公司、{{
            item.total8.totalJS
          }}家经营性路段办理涉路施工项目。办理涉路施工项目最多的公司分别为
          <span v-for="(item, index) in item.total8.PXList" :key="index"
            >,{{ item.orgName }}</span
          >。
        </p>
      </div>
      <div class="item fljcc">
        <!-- 图数据 -->
        <div style="width: 100%; text-align: center">
          <p>{{ formInline.value }}年各公司涉路施工项目办理情况</p>
          <div ref="Chart13" style="height: 314px; width: 100%"></div>
        </div>
      </div>
      <div class="item">
        <p class="title3 sj">
          2.{{ formInline.value }}年各公司涉路施工收入情况比较.
        </p>
        <p class="txt">
          {{ formInline.value }}年涉路施工赔补偿收入排名前三的公司分别是：<span
            v-for="(item, index) in item.total8.SRList"
            :key="index"
            >{{ item.orgName }}，共计{{
              item.totalAmount | formatSum
            }}万元.</span
          >。部分公司因涉及项目赔补偿费用正在协商中，暂未收取相关赔补偿费用。
        </p>
      </div>
      <div class="item fljcc">
        <!-- 图数据 -->
        <div style="width: 100%; text-align: center">
          <p>{{ formInline.value }}年各公司涉路施工配补偿收入情况</p>
          <div ref="Chart14" style="height: 314px; width: 100%"></div>
        </div>
      </div>
      <p class="title1 sj">一、{{ formInline.value }} 年清障收入情况</p>
      <p class="title2 sj">1.总体情况</p>
      <div class="item">
        <p class="txt">
          {{
            formInline.value
          }}年1月20日起启用新的清障收费标准，集团公司全年累计完成清障收入{{
            item.total9.total
          }}万元,是{{
            formInline.value - 1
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
          <p>{{ formInline.value }}年度清障收入占比情况<br />(单位：万元)</p>
          <div ref="Chart15" style="height: 314px; width: 100%"></div>
        </div>
      </div>
      <p class="title2 sj">2.各月份清障收入情况比较</p>
      <div class="item">
        <p class="txt">
          {{ formInline.value }}年月平均收入{{
            item.total10.totalPJ
          }}万元，收入最高的月份分别为
          <span
            v-for="(item, index) in item.total10.totalList.slice(0, 3)"
            :key="index"
            >{{ item.time }}月份</span
          >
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
          {{ formInline.value }}年清障收入排名前三的公司分别为，<span
            v-for="(item, index) in item.total11.totalHBList"
            :key="index"
            >{{ item.orgName }},共计收入
            {{ item.totalAmount | formatSum }}万元;</span
          >经营性路段公司中清障收入最多的公司分别是<span
            v-for="(item, index) in item.total11.totalList"
            :key="index"
            >{{ item.orgName }}、</span
          >。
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
      formInline: { value: moment(new Date()).format("YYYY") },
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
    };
  },
  created() {
    this.src = pdf.createLoadingTask("/public/2022cwbg.pdf");
    this.getData();
    this.getData2();
  },
  mounted() {},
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
    async getData2() {
      const obj = {
        timeType: "CUSTOM",
        startTime: `${this.formInline.value}-01-01 00:00:00`,
        endTime: `${this.formInline.value}-12-31 23:59:59`,
      };

      const res = await reqAnnualTotal(obj);
      this.topObj = res.data;
      // console.log(res);
    },
    async getData() {
      const obj = {
        timeType: "CUSTOM",
        startTime: `${this.formInline.value}-01-01 00:00:00`,
        endTime: `${this.formInline.value}-12-31 23:59:59`,
      };

      const res = await reqCompanyReport(obj);
      // console.log(res);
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
    },
    setData10(res) {
      const { qzjyOrgList } = res.data;
      let ls1 = qzjyOrgList || [],
        ls1s = [],
        ls2s = [],
        ls1gs = [],
        ls2gs = [];

      if (!ls1.经营性路段公司) {
        ls1.经营性路段公司 = [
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

      let arr2 = arr.经营性路段公司.sort(this.compare("totalAmount"));
      let hb = arr.经营性路段公司.concat(arr.高速公路管理公司);
      let hbA = hb.sort(this.compare("totalAmount"));

      this.item.total11.totalHBList = hbA;
      this.item.total11.totalList = arr2;
      console.log({
        arr2: arr2,
      });
      for (let i = 0; i < ls1.经营性路段公司.length; i++) {
        let obj2 = {};
        obj2.value = parseFloat(ls1.经营性路段公司[i].totalAmount) / 10000;
        obj2.name = ls1.经营性路段公司[i].orgName;
        ls2s.push(obj2);
      }
      for (let i = 0; i < ls1.高速公路管理公司.length; i++) {
        let obj2 = {};
        obj2.value = parseFloat(ls1.高速公路管理公司[i].totalAmount) / 10000;
        obj2.name = ls1.高速公路管理公司[i].orgName;
        ls2gs.push(obj2);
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
      let arr2 = arr.sort(this.compare("totalAmount"));
      let sumA = 0;
      this.item.total10.totalList = arr2;
      for (let i = 0; i < ls1.length; i++) {
        sumA += ls1[i].totalAmount;
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount) / 10000;
        obj2.name = ls1[i].time + "月";
        ls2s.push(obj2);
      }
      this.item.total10.totalPJ = sumA / ls1.length / 10000;
      ChartBar.init(this.$refs["Chart16"]);
      ChartBar.show(ls2s);
    },
    setData8(res) {
      const { qzjyOrgTypeList } = res.data;
      let ls1 = qzjyOrgTypeList || [],
        ls1s = [],
        ls2s = [];

      for (let i = 0; i < ls1.length; i++) {
        this.item.total9.total += ls1[i].totalAmount;

        if (ls1[i].orgType == "高速公路管理公司") {
          this.item.total9.totalGS += ls1[i].totalAmount;
          this.item.total9.totalGZ += ls1[i].totalAmountRatio;
        }
        if (ls1[i].orgType == "经营性路段公司") {
          this.item.total9.totalJS += ls1[i].totalAmount;
          this.item.total9.totalJZ += ls1[i].totalAmountRatio;
        }
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount) / 10000;
        obj2.name = ls1[i].orgName;
        ls2s.push(obj2);
      }
      ChartBarAmount.init(this.$refs["Chart15"]);
      ChartBarAmount.show(ls2s);
    },
    setData7(res) {
      const { slsgOrgList } = res.data;
      let ls1 = slsgOrgList || [],
        ls1s = [],
        ls2s = [];

      let arr = JSON.parse(JSON.stringify(slsgOrgList));
      let arr1 = arr.sort(this.compare("totalCount"));
      let arr2 = arr.sort(this.compare("totalAmount"));
      this.item.total8.PXList = arr1;
      this.item.total8.SRList = arr2;

      for (let i = 0; i < ls1.length; i++) {
        this.item.total8.total += ls1[i].totalCount;

        if (ls1[i].orgType == "高速公路管理公司") {
          this.item.total8.totalGS += ls1[i].totalCount;
        }
        if (ls1[i].orgType == "经营性路段公司") {
          this.item.total8.totalJS += ls1[i].totalCount;
        }

        let obj = {};
        obj.value = ls1[i].totalCount;
        obj.name = ls1[i].orgName;
        ls1s.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount) / 10000;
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
        obj.value = parseFloat(ls1[i].totalAmount) / 10000;
        obj.name = ls1[i].time + "月";
        ls1s.push(obj);
      }
      ChartBar.init(this.$refs["Chart12"]);
      ChartBar.show(ls1s);
    },
    setData5(res) {
      const { slsgTypeList } = res.data;
      let ls1 = slsgTypeList || [],
        ls1s = [];
      for (let i = 0; i < ls1.length; i++) {
        this.item.total7.total += ls1[i].totalCount;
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
      const { slsgOrgTypeList } = res.data;
      let ls1 = slsgOrgTypeList || [],
        ls1s = [],
        ls2s = [];
      for (let i = 0; i < ls1.length; i++) {
        this.item.total5.total += ls1[i].totalCount;
        this.item.total6.total += ls1[i].totalAmount;

        if (ls1[i].orgType == "经营性路段公司") {
          this.item.total6.totalJQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total6.totalJZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0`;
        }
        if (ls1[i].orgType == "高速公路管理公司") {
          this.item.total6.totalCQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total6.totalCZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0`;
        }
        if (ls1[i].orgType == "经营性路段公司") {
          this.item.total5.totalJQ = ls1[i].totalCount ? ls1[i].totalCount : 0;
          this.item.total5.totalJZ = ls1[i].totalCountRatio
            ? ls1[i].totalCountRatio
            : `0`;
        }
        if (ls1[i].orgType == "高速公路管理公司") {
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
        obj2.value = parseFloat(ls1[i].totalAmount) / 10000;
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

      let arr1 = arr.经营性路段公司.sort(this.compare("totalCount"));
      let arr2 = arr.经营性路段公司.sort(this.compare("totalAmount"));

      let hb = arr.经营性路段公司.concat(arr.高速公路管理公司);
      let hbA = hb.sort(this.compare("totalAmount"));
      let hbC = hb.sort(this.compare("totalCount"));

      this.item.total4zCList = hbC;
      this.item.total4zJList = hbA;
      this.item.total4CList = arr1;
      this.item.total4JList = arr2;
      // console.log({
      //   hbA: hbA,
      //   hbC: hbC,
      // });
      for (let i = 0; i < ls1.经营性路段公司.length; i++) {
        let obj = {};
        obj.value = parseFloat(ls1.经营性路段公司[i].totalCount);
        obj.name = ls1.经营性路段公司[i].orgName;
        ls1s.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1.经营性路段公司[i].totalAmount) / 10000;
        obj2.name = ls1.经营性路段公司[i].orgName;
        ls2s.push(obj2);
      }
      for (let i = 0; i < ls1.高速公路管理公司.length; i++) {
        let obj = {};
        obj.value = parseFloat(ls1.高速公路管理公司[i].totalCount);
        obj.name = ls1.高速公路管理公司[i].orgName;
        ls1gs.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1.高速公路管理公司[i].totalAmount) / 10000;
        obj2.name = ls1.高速公路管理公司[i].orgName;
        ls2gs.push(obj2);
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
      let arr1 = arr.sort(this.compare("totalCount"));
      let arr2 = arr.sort(this.compare("totalAmount"));
      let sumC = 0;
      let sumA = 0;
      this.item.total3CList = arr1;
      this.item.total3JList = arr2;
      for (let i = 0; i < ls1.length; i++) {
        sumC += ls1[i].totalCount;
        sumA += ls1[i].totalAmount;
        let obj = {};
        obj.value = parseFloat(ls1[i].totalCount);
        obj.name = ls1[i].time + "月";
        ls1s.push(obj);
        let obj2 = {};
        obj2.value = parseFloat(ls1[i].totalAmount);
        obj2.name = ls1[i].time + "月";
        ls2s.push(obj2);
      }
      this.item.total3.totalPJ = sumC / ls1.length;
      this.item.total4.totalPJ = sumA / ls1.length;
      ChartBar.init(this.$refs["Chart3"]);
      ChartBar.show(ls1s);
      ChartBar.init(this.$refs["Chart4"]);
      ChartBar.show(ls2s);
    },
    setData1(res) {
      const { pbcOrgTypeList } = res.data;
      let ls1 = pbcOrgTypeList || [],
        ls1s = [],
        ls2s = [];
      for (let i = 0; i < ls1.length; i++) {
        this.item.total1.total += ls1[i].totalCount;
        this.item.total2.total += ls1[i].totalAmount;

        if (ls1[i].orgType == "经营性路段公司") {
          this.item.total2.totalJQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total2.totalJZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0%`;
        }
        if (ls1[i].orgType == "高速公路管理公司") {
          this.item.total2.totalCQ = ls1[i].totalAmount
            ? ls1[i].totalAmount
            : 0;
          this.item.total2.totalCZ = ls1[i].totalAmountRatio
            ? ls1[i].totalAmountRatio
            : `0%`;
        }
        if (ls1[i].orgType == "经营性路段公司") {
          this.item.total1.totalJQ = ls1[i].totalCount ? ls1[i].totalCount : 0;
          this.item.total1.totalJZ = ls1[i].totalCountRatio
            ? ls1[i].totalCountRatio
            : `0%`;
        }
        if (ls1[i].orgType == "高速公路管理公司") {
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
  .item + .item {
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