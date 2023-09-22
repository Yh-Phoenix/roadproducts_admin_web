<template>
  <div class="form">
    <div class="title">文书填报预览：</div>
    <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">

      <el-tabs v-model="activeIndex" tab-position="left" style="padding:10px">
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">1</p>公路赔偿事件现场勘察报告<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">
            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿事件现场勘察报告</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('kybg', '公路赔偿事件现场勘察报告')">下载文书</el-button>
              </el-col>

              <!-- <el-col :span="14" style="display: flex;justify-content: end;">
                <el-button v-print="print" style="margin-left: 10px" size="small" type="success"
                  icon="el-icon-download">打印文书</el-button>
              </el-col> -->
            </el-row>


            <div id="print">

              <el-row>

                <el-col :span="8">
                  <el-form-item label="事件" prop="kybg.count">
                    <el-input class="w_w" v-model="ruleForm1.kybg.caseDesc" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="8">
                  <el-form-item label="初次或补充勘验" prop="kybg.count">
                    <el-input class="w_w" v-model="ruleForm1.kybg.count" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="8">
                  <el-form-item label="事件地点" prop="">
                    <el-input class="w_w" v-model="ruleForm1.kybg.faAddress" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="8">
                  <el-form-item label="事发时间" prop="">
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
              </el-row>
              <el-row>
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
              <div class="third-title">
                <p></p>保护现场人员
              </div>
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
                  <el-form-item label="现场有无变动或变动记录" prop="" class="change-label-calss">
                    <el-input class="w_w" v-model="ruleForm1.kybg.changeRecord" disabled placeholder=" "></el-input>

                  </el-form-item>
                </el-col>

                <el-col>
                  <el-form-item label="勘验记录" prop="">
                    <el-input type="textarea" class="w_w" v-model="ruleForm1.kybg.record" :rows="6" disabled
                      placeholder=" "></el-input>

                  </el-form-item>
                </el-col>
              </el-row>

              <div class="third-title">
                <p></p>现场勘验组成人员
              </div>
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

              <el-row>
                <el-col>
                  <el-form-item label="勘测时间" prop="">

                    <el-input class="w_w" v-model="ruleForm1.kybg.kyStartTime" disabled placeholder=" "></el-input>
                    至
                    <el-input class="w_w" v-model="ruleForm1.kybg.kyEndTime" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>
              </el-row>

              <div class="third-title">
                <p></p>当事人情况
              </div>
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
              <div class="third-title">
                <p></p>见证人
              </div>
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
              </el-row>

            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">2</p>现场勘察平面图<i class="el-icon-caret-right"></i>


          </div>
          <div class="box">
            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>现场勘察平面图</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('kcpmt', '现场勘察平面图')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="img-div" style="margin: 0 auto; width:150px; height:150px">
              <el-image style="width: 100%; height: 100%" :src="imgPath + ruleForm1.kcpmt.kcpmt.path"
                :preview-src-list="[imgPath + ruleForm1.kcpmt.kcpmt.path]">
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
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">3</p>公路赔偿事件审批表<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">
            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿事件审批表</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('sjspb', '公路赔偿事件审批表')">下载文书</el-button>
              </el-col>
            </el-row>

            <el-row>

              <el-col :span="8">
                <el-form-item label="事件来源" prop="kybg.count">
                  <el-input class="w_w" v-model="ruleForm1.sjspb.caseSource" disabled placeholder=" "></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="受案时间" prop="kybg.count">
                  <el-input class="w_w" v-model="ruleForm1.sjspb.saDate" disabled placeholder=" "></el-input>
                </el-form-item>
              </el-col>


              <el-col :span="8">
                <el-form-item label="事件原由" prop="kybg.count">
                  <el-input class="w_w" v-model="ruleForm1.sjspb.caseDesc" disabled placeholder=" "></el-input>
                </el-form-item>
              </el-col>


            </el-row>
            <div class="third-title">
              <p></p>当事人基本情况
            </div>
            <div v-for="(t, i) in ruleForm1.sjspb.inners" :key="('3' + i) * Date.now()">
              <el-row>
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

                <el-col :span="8">
                  <el-form-item label="身份证号" prop="kybg.count">
                    <el-input class="w_w" v-model="t.dsr.idNumber" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="8">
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
              <el-row>
                <div class="third-title">
                  <p></p>法人或其他组织
                </div>
                <el-col :span="8">
                  <el-form-item label="名称" prop="kybg.count">
                    <el-input class="w_w" v-model="t.frmc" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="法定代表人" prop="kybg.count">
                    <el-input class="w_w" v-model="t.fddbr" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="地址" prop="kybg.count">
                    <el-input class="w_w" v-model="t.dz" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item label="联系电话" prop="kybg.count">
                    <el-input class="w_w" v-model="t.lxdh" disabled placeholder=" "></el-input>
                  </el-form-item>
                </el-col>


                <el-col :span="8">
                  <el-form-item label="事件基本情况" prop="kybg.count">
                    <el-input type="textarea" class="w_w" v-model="t.record" :rows="6" disabled
                      placeholder=" "></el-input>
                  </el-form-item>
                </el-col>

              </el-row>
            </div>

          </div>

        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">4</p>公路赔偿事件勘察验查笔录<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿事件勘察验查笔录</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('kyjcbl', '公路赔偿事件勘察验查笔录')">下载文书</el-button>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="8">
                <el-form-item label="事件编号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.kyjcbl.caseNumber" disabled></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="事件原由" prop="">
                  <el-input class="w_w" v-model="ruleForm1.kyjcbl.caseDesc" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="天气情况" prop="">
                  <el-input class="w_w" v-model="ruleForm1.kyjcbl.weather" disabled></el-input>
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
                <el-form-item label="勘验场所" prop="">
                  <el-input class="w_w" v-model="ruleForm1.kyjcbl.address" disabled></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <div class="third-title">
              <p></p>勘验人
            </div>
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

            <div class="third-title">
              <p></p>当事人或当事人代表
            </div>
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

            <div class="third-title">
              <p></p>被邀请人
            </div>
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

            <div class="third-title">
              <p></p>记录人
            </div>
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
            <el-row>
              <el-col :span="8">
                <el-form-item label="勘验情况及结果" prop="">
                  <el-input type="textarea" :rows="6" class="w_w" v-model="ruleForm1.kyjcbl.record" disabled></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">5</p>公路赔偿事件询问笔录<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿事件询问笔录</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('xwbl', '公路赔偿事件询问笔录')">下载文书</el-button>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="8">
                <el-form-item label="事件编号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.xwbl.caseNumber" disabled></el-input>
                </el-form-item>
              </el-col>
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
                <el-form-item label="与事件关系" prop="">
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
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">6</p>公路赔偿事件调查报告<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿事件调查报告</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('dcbg', '公路赔偿事件调查报告')">下载文书</el-button>
              </el-col>
            </el-row>

            <el-form :model="ruleForm1" label-width="140px" ref="ruleForm1" class="demo-ruleForm">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="事件编号" prop="">
                    <el-input class="w_w" v-model="ruleForm1.dcbg.caseNumber" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="事件原由" prop="">
                    <el-input class="w_w" v-model="ruleForm1.dcbg.caseDesc" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <div class="third-title">
                <p></p>事件调查人员姓名及证件号
              </div>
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
              <div class="third-title">
                <p></p>当事人基本情况
              </div>
              <div v-for="(item, index) in ruleForm1.dcbg.inners" :key="index">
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


              <el-row>
                <el-col :span="8">
                  <el-form-item label="事件调查经过及讨论" prop="">
                    <el-input type="textarea" class="w_w" :rows="6" v-model="ruleForm1.dcbg.inners[0].record"
                      disabled></el-input>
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
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">7</p>公路赔偿通知书<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿通知书</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('tzs', '公路赔偿通知书')">下载文书</el-button>
              </el-col>
            </el-row>


            <el-row>
              <el-col :span="8">
                <el-form-item label="事件编号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.tzs.caseNumber" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="时间" prop="">
                  <el-input class="w_w" v-model="ruleForm1.tzs.date" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="地点" prop="">
                  <el-input class="w_w" v-model="ruleForm1.tzs.address" disabled></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <div class="third-title">
              <p></p>当事人基本情况
            </div>
            <div class="basic-information" v-for="(t, i) in ruleForm1.tzs.inners" :key="('7' + i) * Date.now()">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="姓名" prop="">
                    <el-input class="w_w" v-model="t.dsr.name" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="住址" prop="">
                    <el-input class="w_w" v-model="t.dsr.address" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="单位名称" prop="">
                    <el-input class="w_w" v-model="t.dsr.occupation" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="车辆所在地" prop="">
                    <el-input class="w_w" v-model="t.dsr.carAddress" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="车型" prop="">
                    <el-input class="w_w" v-model="t.dsr.carModel" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="车牌号" prop="">
                    <el-input class="w_w" v-model="t.dsr.carPlate" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="法定代表人" prop="">
                    <el-input class="w_w" v-model="t.dsr.dlr.name" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="事实认定" prop="">
                    <el-input type="textarea" class="w_w" :rows="6" v-model="t.record" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>

          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">8</p>驾驶证行车证复印件<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">


            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>驾驶证行车证复印件</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('zfyj', '驾驶证行车证复印件')">下载文书</el-button>
              </el-col>
            </el-row>

            <div v-for="(item, index) in ruleForm1.zfyj.inners" :key="index * Date.now()">
              <el-form-item label="当事人姓名" prop="">
                <el-input class="w_w" v-model="item.dsr.name" disabled></el-input>
              </el-form-item>
              <div style="margin-bottom: 20px;margin-left: 17px;display: flex">
                <span class="spanName">车辆行驶证复印件</span>
                <div v-for="(item1, index1) in item.xszList" style="margin-right: 10px" :key="index1">
                  <el-image style="width: 100px; height: 100px" :src="imgPath + item1.path"
                    :preview-src-list="[imgPath + item1.path]">
                  </el-image>
                </div>
              </div>
              <div style="margin-bottom: 20px;margin-left: 17px;display: flex">
                <span class="spanName">车辆驾驶证复印件</span>
                <div v-for="(item1, index1) in item.jszList" style="margin-right: 10px" :key="index1">
                  <el-image style="width: 100px; height: 100px" :src="imgPath + item1.path"
                    :preview-src-list="[imgPath + item1.path]">
                  </el-image>
                </div>
              </div>

              <div style="margin-bottom: 20px;margin-left: 44px;display: flex">
                <span class="spanName">身份证复印件</span>
                <div v-for="(item1, index1) in item.sfzList" style="margin-right: 10px" :key="index1">
                  <el-image style="width: 100px; height: 100px" :src="imgPath + item1.path"
                    :preview-src-list="[imgPath + item1.path]">
                  </el-image>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">9</p>照片<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">


            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>照片</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('zp', '照片')">下载文书</el-button>
              </el-col>
            </el-row>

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
              <div v-for="(item) in t.images" :Key="item.ch">
                <el-image style="width: 150px; height: 150px;margin-left: 140px;margin-bottom: 20px"
                  :src="imgPath + item.path" :preview-src-list="[imgPath + item.path]">
                </el-image>
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">10</p>票据复印件<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">


            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>票据复印件</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('pjfyj', '票据复印件')">下载文书</el-button>
              </el-col>
            </el-row>

            <div class="bill" v-for="(t, i) in ruleForm1.pjfyj.inners" :key="('9' + i) * Date.now()">
              <el-form-item label="车牌" prop="">
                <el-input class="w_w" v-model="t.carPlate" disabled></el-input>
              </el-form-item>
              <div v-for="(item) in t.images" :key="item.id">
                <el-image style="width: 150px; height: 150px;margin-left: 140px;margin-bottom: 20px"
                  :src="imgPath + item.path" :preview-src-list="[imgPath + item.path]">
                </el-image>
              </div>
              <!--        <img v-for="img in t.images" :key="img.id" width="200px" height="200px" :src="imgPath + t.path" alt="">-->
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">11</p>公路赔偿事件管理文书送达回证<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿事件管理文书送达回证</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('hz', '公路赔偿事件管理文书送达回证')">下载文书</el-button>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="8">
                <el-form-item label="事件编号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.kyjcbl.caseNumber" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="事件原由" prop="">
                  <el-input class="w_w" v-model="ruleForm1.hz.caseDesc" disabled></el-input>
                </el-form-item>
              </el-col>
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

            <div class="third-title">
              <p></p>送达文书信息
            </div>
            <div v-for="(item, index) in ruleForm1.hz.inners" :key="index">

              <el-row>
                <el-col :span="8">
                  <el-form-item label="送达文书名称" prop="">
                    <el-input class="w_w" v-model="item.wsmc" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="送达人" prop="">
                    <el-input class="w_w" v-model="item.sdr" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="收到日期" prop="">
                    <el-input class="w_w" v-model="item.sdrq" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="受送达人" prop="">
                    <el-input class="w_w" v-model="item.ssdr" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">12</p>公路赔偿事件结案报告<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>公路赔偿事件结案报告</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('jabg', '公路赔偿事件结案报告')">下载文书</el-button>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="8">
                <el-form-item label="事件编号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.jabg.caseNumber" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="事件原由" prop="">
                  <el-input class="w_w" v-model="ruleForm1.jabg.caseDesc" disabled></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <div class="third-title">
              <p></p>案件承办人
            </div>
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
            <el-row>
              <el-col :span="8">
                <el-form-item label="赔偿决定" prop="">
                  <el-input class="w_w" type="textarea" :rows="6" v-model="ruleForm1.jabg.pcjd" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="执行情况" prop="">
                  <el-input class="w_w" type="textarea" :rows="6" v-model="ruleForm1.jabg.zxqk" disabled></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </el-tab-pane>
        <el-tab-pane>
          <div slot="label" class="div">
            <p class="p">13</p>高速公路路产赔偿协议<i class="el-icon-caret-right"></i>
          </div>
          <div class="box">

            <el-row>
              <el-col :span="6">
                <div class="second-title"><span>高速公路路产赔偿协议</span></div>
              </el-col>
              <el-col :span="4">
                <el-button style="margin-left: 10px" size="small" type="warning" icon="el-icon-download"
                  @click="downloadFn('pcxy', '高速公路路产赔偿协议')">下载文书</el-button>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="8">
                <el-form-item label="事件编号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.pcxy.caseNumber" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="公司名称" prop="">
                  <el-input class="w_w" v-model="ruleForm1.pcxy.companyDesc" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="大队" prop="">
                  <el-input class="w_w" v-model="ruleForm1.pcxy.dd" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="中队" prop="">
                  <el-input class="w_w" v-model="ruleForm1.pcxy.zd" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="赔偿协议编号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.pcxy.tzsNumber" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="办理单位名称" prop="">
                  <el-input class="w_w" v-model="ruleForm1.pcxy.handlingUnit" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="路段及桩号" prop="">
                  <el-input class="w_w" v-model="ruleForm1.pcxy.roadDirection" disabled></el-input>
                </el-form-item>
              </el-col>

            </el-row>
            <el-row v-for="(t, i) in ruleForm1.pcxy.inners" :key="('11' + i) * Date.now()">
              <el-col :span="8">
                <el-form-item label="赔偿金额(元)" prop="">
                  <el-input class="w_w" v-model="t.amount" disabled></el-input>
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

        </el-tab-pane>

      </el-tabs>



    </el-form>

  </div>
</template>

<script>
import { getAllDocData } from '@/api/roadProducts/tReportClaimInfo'
import moment from 'moment/moment'
import axios from 'axios'
import { getToken } from '@/utils/auth'

export default {
  data() {
    return {
      print: {
        id: "print",
        popTitle: "1", // 打印配置页上方标题
        extraHead: "", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
        preview: "", // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
        previewTitle: "", // 打印预览的标题（开启预览模式后出现）,
        previewPrintBtnLabel: "", // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
        zIndex: "", // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
        previewBeforeOpenCallback() { }, //预览窗口打开之前的callback（开启预览模式调用）
        previewOpenCallback() { }, // 预览窗口打开之后的callback（开启预览模式调用）
        beforeOpenCallback() { }, // 开启打印前的回调事件
        openCallback() { }, // 调用打印之后的回调事件
        closeCallback() { }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
        url: "",
        standard: "",
        extraCss: "",
      },
      loading: true,
      imgPath: '',
      // tab切换的绑定值
      activeIndex: 0,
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
            carPlate: '',
            carModel: '',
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
          byrqName: '',
          byqrOccupation: '',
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
          caseNumber: '',
          date: '',
          dd: '',
          xwr: '',
          jlr: '',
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
              carPlate: '',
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
              dlr: {
                name: ''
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
              dsr: {
                name: ''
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

    this.activeIndex = this.$route.query.activeIndex || this.activeIndex

  },
  methods: {
    getData() {
      getAllDocData(this.$route.query.id).then(
        res => {
          this.ruleForm1 = res.data

          console.log(this.ruleForm1);
          for (const key in this.ruleForm1) {
            if (!this.ruleForm1[key]) {
              this.ruleForm1[key] = {}
            }
          }
          console.log(this.ruleForm1);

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
              carPlate: '',
              carModel: '',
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
          if (!this.ruleForm1.kyjcbl.kcrList || this.ruleForm1.kyjcbl.kcrList.length == 0) {
            this.ruleForm1.kyjcbl.kcrList = [
              {
                name: '',
                occupation: ''
              }
            ]
          }
          if (!this.ruleForm1.kyjcbl.dsrList || this.ruleForm1.kyjcbl.dsrList.length == 0) {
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
          if (!this.ruleForm1.zfyj.inners || this.ruleForm1.zfyj.inners.length == 0) {
            this.ruleForm1.zfyj.inners = [
              {
                dsr: {
                  name: ''
                },
                xszList: [],
                jszList: [],
                sfzList: []
              }
            ]
          }
          if (!this.ruleForm1.zfyj.inners[0].xszList) this.ruleForm1.zfyj.inners[0].xszList = []
          if (!this.ruleForm1.zfyj.inners[0].jszList) this.ruleForm1.zfyj.inners[0].jszList = []
          if (!this.ruleForm1.zfyj.inners[0].sfzList) this.ruleForm1.zfyj.inners[0].sfzList = []
          this.ruleForm1.zfyj.inners.map((item) => {
            if (!item.dsr)
              item.dsr = {
                name: ''
              }
          })
          // 照片数据处理
          if (!this.ruleForm1.zp.inners || this.ruleForm1.zp.inners.length == 0) {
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
          if (!this.ruleForm1.xwbl.inners || this.ruleForm1.xwbl.inners?.length == 0) {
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
          if (!this.ruleForm1.xwbl.inners[0].person || this.ruleForm1.xwbl.inners[0].person == {}) {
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
          if (!this.ruleForm1.dcbg.inners || this.ruleForm1.dcbg.inners.length == 0) {
            this.ruleForm1.dcbg.inners = [{
              record: '',
              remark: '',
              dbr: '',
              dsr: {
                name: '',
                address: '',
                occupation: '',
                carModel: '',
                carPlate: '',
                carAddress: ''
              }
            }]
          }
          if (!this.ruleForm1.dcbg.dcrList || this.ruleForm1.dcbg.dcrList.length == 0) {
            this.ruleForm1.dcbg.dcrList = [{
              name: '',
              idNumber: ''
            }]
          }
          if (!this.ruleForm1.dcbg.inners[0].dsr || this.ruleForm1.dcbg.inners[0].dsr == {}) {
            this.ruleForm1.dcbg.inners[0].dsr = {
              name: '',
              address: '',
              occupation: '',
              carModel: '',
              carPlate: '',
              carAddress: ''
            }
          }
          // 公路赔偿通知书数据处理
          if (!this.ruleForm1.tzs) this.ruleForm1.tzs = {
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
                dlr: {
                  name: ''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            ]
          }
          if (!this.ruleForm1.tzs.inners || this.ruleForm1.tzs.inners.length == 0) {
            this.ruleForm1.tzs.inners = [{
              record: '',
              dsr: {
                name: '',
                address: '',
                dlr: {
                  name: ''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            ]
          }
          this.ruleForm1.tzs.inners = this.ruleForm1.tzs.inners.map((item) => {
            if (!item.dsr || item.dsr == {}) {
              item.dsr = {
                name: '',
                address: '',
                dlr: {
                  name: ''
                },
                carModel: '',
                carPlate: '',
                occupation: '',
                carAddress: ''
              }
            }
            if (!item.dsr.dlr || item.dsr.dlr == {}) {
              item.dsr.dlr = {
                name: ''
              }
            }
            return item
          })
          // 公路赔偿事件管理文书送达回证数据处理
          if (!this.ruleForm1.hz.inners || this.ruleForm1.hz.inners.length == 0) {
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
          if (!this.ruleForm1.jabg.cbrList || this.ruleForm1.jabg.cbrList.length == 0) {
            this.ruleForm1.jabg.cbrList = [
              {
                name: '',
                idNumber: ''
              }
            ]
          }
          // 高速公路路产赔偿协议数据处理
          if (!this.ruleForm1.pcxy.inners || this.ruleForm1.pcxy.inners.length == 0) {
            this.ruleForm1.pcxy.inners = [{
              car: '',
              record: '',
              lossRecord: '',
              amount: '',
              chineseAmount: ''
            }]
          }
          // 公路赔（补）偿票据复印件数据处理
          if (!this.ruleForm1.pjfyj.inners || this.ruleForm1.pjfyj.inners.length == 0) {
            this.ruleForm1.pjfyj.inners = [
              {
                carPlate: '',
                images: []
              }
            ]
          }


          if (!this.ruleForm1.pjfyj.inners[0].images) this.ruleForm1.pjfyj.inners[0].images = []
          this.loading = false
        }
      )
    },

    downloadFn(item, name) {
      // console.log(item, name);
      axios({
        method: 'get',
        headers: { Authorization: 'Bearer ' + getToken() },
        url: process.env.VUE_APP_BASE_API + `/roadProducts/pbcDocData/downloadDoc/${this.$route.query.id}/${item}`,
      }).then(
        res => {
          // console.log(res);
          let arr = []
          if (res.headers['download-filename']) {
            arr = res.headers['download-filename'].split('.')[1]

          } else if (res.headers['content-disposition']) {
            arr = res.headers['content-disposition'].split('.')[1]

          } else {
            return
          }
          // let arr = res.headers['download-filename'].split('.')[1] 
          this.downloadGet(`/roadProducts/pbcDocData/downloadDoc/${this.$route.query.id}/${item}`, name + '.' + arr)
        }
      )
    }

  }
}
</script>
Printing documents
<style lang="scss" scoped>
@media print {
  #print {
    width: 210mm;
    /* A4 纸张宽度 */
    height: 297mm;
    /* A4 纸张高度 */
    margin: 0 auto;
    transform: scale(1);

    flex-wrap: wrap;

    .no-print {
      display: none;
    }

    @page {
      size: auto A4 landscape;
      /* auto is the initial value */
      margin: 3mm;
      /* this affects the margin in the printer settings */
    }
  }
}

.form {
  margin-top: 19px;
  background: #FFFFFF;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  ::v-deep .is-active {
    background-image: linear-gradient(to right, #FDEAE3, #FFFFFF);
    color: #FF2A00;

    .div {
      .p {
        background: #FF2A00;
        color: #FFFFFF;
      }

      i {
        visibility: visible;
      }
    }
  }

  ::v-deep .el-tabs__nav-wrap {
    background-color: #F8F8F9;
    width: 303px;
  }

  ::v-deep .el-tabs__active-bar {
    display: none;
  }

  ::v-deep .el-tabs__item {
    height: 62px;
  }

  .div {
    position: relative;
    display: flex;
    justify-content: flex-start;
    text-align: center;
    align-items: center;
    line-height: 62px;

    .p {
      margin: 0;
      width: 22px;
      height: 22px;
      background: #E2E2E2;
      border-radius: 50%;
      color: #333333;
      line-height: 22px;
      margin-right: 22px;
    }

    i {
      visibility: hidden;
      margin-left: 8px;
    }
  }

  .box {
    padding: 0 29px;
  }
}

.title {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  min-width: 108px;
  max-width: 150px;
  height: 32px;
  background: #FDEAE3;
  border-radius: 4px;
  border-bottom-right-radius: 30px;
  text-align: center;
  line-height: 32px;
  padding-right: 20px;
  position: relative;

  &::before {
    display: block;
    content: '';
    width: 3px;
    height: 14px;
    background: #FF7800;
    border-radius: 1px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }
}

.second-title {
  width: 213px;
  height: 35px;
  background: linear-gradient(-90deg, #FFC82C, #FF6638);
  border-radius: 0 20px 0 20px;
  text-align: center;
  line-height: 35px;
  margin-bottom: 23px;

  span {
    font-size: 14px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    color: #FFFFFF;
    line-height: 18px;
  }
}

.third-title {
  height: 14px;
  font-size: 14px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  color: #0083FE;
  display: flex;
  margin: 20px 0;
  align-items: center;

  //justify-content: center;
  p {
    margin-right: 8px;
    width: 17px;
    height: 17px;
    border: 1px solid #0084FF;
    border-radius: 50%;
  }
}

.spanName {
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

::v-deep .el-input {
  width: 280px !important;
}

::v-deep .el-textarea {
  width: 280px !important;
}

::v-deep .el-input .el-input__inner {
  width: 100%;
}

.change-label-calss ::v-deep .el-form-item__label {
  line-height: 20px;
}
</style>
