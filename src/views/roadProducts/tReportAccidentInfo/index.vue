<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="单位编号" prop="companyId">
        <el-input
          v-model="queryParams.companyId"
          placeholder="请输入单位编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位名称" prop="companyDesc">
        <el-input
          v-model="queryParams.companyDesc"
          placeholder="请输入单位名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="中队ID" prop="orgId">
        <el-input
          v-model="queryParams.orgId"
          placeholder="请输入中队ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="中队名称" prop="orgDesc">
        <el-input
          v-model="queryParams.orgDesc"
          placeholder="请输入中队名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="记录时间" prop="reportTime">
        <el-date-picker clearable
          v-model="queryParams.reportTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择记录时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="记录人" prop="reporter">
        <el-input
          v-model="queryParams.reporter"
          placeholder="请输入记录人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="巡查编号" prop="roadId">
        <el-input
          v-model="queryParams.roadId"
          placeholder="请输入巡查编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="事故日期，默认当天" prop="accidentDate">
        <el-date-picker clearable
          v-model="queryParams.accidentDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择事故日期，默认当天">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="事故时间" prop="accidentTime">
        <el-date-picker clearable
          v-model="queryParams.accidentTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择事故时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="事故路段" prop="accidentRoad">
        <el-input
          v-model="queryParams.accidentRoad"
          placeholder="请输入事故路段"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="事故方向" prop="accidentDir">
        <el-input
          v-model="queryParams.accidentDir"
          placeholder="请输入事故方向"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="事故位置  路段起止桩号KM" prop="accidentLocationKm">
        <el-input
          v-model="queryParams.accidentLocationKm"
          placeholder="请输入事故位置  路段起止桩号KM"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="车辆数量" prop="carNum">
        <el-input
          v-model="queryParams.carNum"
          placeholder="请输入车辆数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="车牌号码" prop="plateNum">
        <el-input
          v-model="queryParams.plateNum"
          placeholder="请输入车牌号码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="类型描述" prop="typeDesc">
        <el-input
          v-model="queryParams.typeDesc"
          placeholder="请输入类型描述"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="涉及人员数量" prop="peopleCnt">
        <el-input
          v-model="queryParams.peopleCnt"
          placeholder="请输入涉及人员数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="人员伤亡  1是 0 否" prop="isHurt">
        <el-input
          v-model="queryParams.isHurt"
          placeholder="请输入人员伤亡  1是 0 否"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="伤亡情况" prop="hurtDesc">
        <el-input
          v-model="queryParams.hurtDesc"
          placeholder="请输入伤亡情况"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否抛洒  1是 0 否" prop="isDrip">
        <el-input
          v-model="queryParams.isDrip"
          placeholder="请输入是否抛洒  1是 0 否"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否起火 1是" prop="isFire">
        <el-input
          v-model="queryParams.isFire"
          placeholder="请输入是否起火 1是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="危险品泄露 1是" prop="isDangerous">
        <el-input
          v-model="queryParams.isDangerous"
          placeholder="请输入危险品泄露 1是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否路产损坏  1是 0否" prop="isDamage">
        <el-input
          v-model="queryParams.isDamage"
          placeholder="请输入是否路产损坏  1是 0否"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="损坏情况" prop="damageDesc">
        <el-input
          v-model="queryParams.damageDesc"
          placeholder="请输入损坏情况"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="占有车道" prop="road">
        <el-input
          v-model="queryParams.road"
          placeholder="请输入占有车道"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="断面车道数" prop="partRoad">
        <el-input
          v-model="queryParams.partRoad"
          placeholder="请输入断面车道数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="占用车道数" prop="effectRoad">
        <el-input
          v-model="queryParams.effectRoad"
          placeholder="请输入占用车道数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="通知时间" prop="callTime">
        <el-date-picker clearable
          v-model="queryParams.callTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择通知时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="到场时间" prop="startTime">
        <el-date-picker clearable
          v-model="queryParams.startTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择到场时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="离场时间" prop="endTime">
        <el-date-picker clearable
          v-model="queryParams.endTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择离场时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="处理时间  自动计算" prop="handleTime">
        <el-date-picker clearable
          v-model="queryParams.handleTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择处理时间  自动计算">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="现场工作记录" prop="handleDesc">
        <el-input
          v-model="queryParams.handleDesc"
          placeholder="请输入现场工作记录"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="照片url" prop="picUrl">
        <el-input
          v-model="queryParams.picUrl"
          placeholder="请输入照片url"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="事故位置  路段起止桩号M" prop="accidentLocationM">
        <el-input
          v-model="queryParams.accidentLocationM"
          placeholder="请输入事故位置  路段起止桩号M"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="唯一业务号" prop="businessId">
        <el-input
          v-model="queryParams.businessId"
          placeholder="请输入唯一业务号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="处理人" prop="handler">
        <el-input
          v-model="queryParams.handler"
          placeholder="请输入处理人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="巡查路段id" prop="tRoadMainLineInfoId">
        <el-input
          v-model="queryParams.tRoadMainLineInfoId"
          placeholder="请输入巡查路段id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="现场情况" prop="situation">
        <el-input
          v-model="queryParams.situation"
          placeholder="请输入现场情况"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="互通id" prop="interflowId">
        <el-input
          v-model="queryParams.interflowId"
          placeholder="请输入互通id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="互通名称" prop="interflowDesc">
        <el-input
          v-model="queryParams.interflowDesc"
          placeholder="请输入互通名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="匝道id" prop="rampId">
        <el-input
          v-model="queryParams.rampId"
          placeholder="请输入匝道id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="匝道名称" prop="rampDesc">
        <el-input
          v-model="queryParams.rampDesc"
          placeholder="请输入匝道名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="匝道编码" prop="rampCode">
        <el-input
          v-model="queryParams.rampCode"
          placeholder="请输入匝道编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="连接线id" prop="linkId">
        <el-input
          v-model="queryParams.linkId"
          placeholder="请输入连接线id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="连接线名称" prop="linkDesc">
        <el-input
          v-model="queryParams.linkDesc"
          placeholder="请输入连接线名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="其他:位置描述" prop="locationDesc">
        <el-input
          v-model="queryParams.locationDesc"
          placeholder="请输入其他:位置描述"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上报人" prop="uploader">
        <el-input
          v-model="queryParams.uploader"
          placeholder="请输入上报人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['roadProducts:tReportAccidentInfo:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['roadProducts:tReportAccidentInfo:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['roadProducts:tReportAccidentInfo:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['roadProducts:tReportAccidentInfo:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="tReportAccidentInfoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="单位编号" align="center" prop="companyId" />
      <el-table-column label="单位名称" align="center" prop="companyDesc" />
      <el-table-column label="中队ID" align="center" prop="orgId" />
      <el-table-column label="中队名称" align="center" prop="orgDesc" />
      <el-table-column label="记录时间" align="center" prop="reportTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.reportTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="记录人" align="center" prop="reporter" />
      <el-table-column label="事故类型" align="center" prop="accidentType" />
      <el-table-column label="巡查编号" align="center" prop="roadId" />
      <el-table-column label="事故日期，默认当天" align="center" prop="accidentDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.accidentDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="事故时间" align="center" prop="accidentTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.accidentTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="事故路段" align="center" prop="accidentRoad" />
      <el-table-column label="事故方向" align="center" prop="accidentDir" />
      <el-table-column label="事故位置  路段起止桩号KM" align="center" prop="accidentLocationKm" />
      <el-table-column label="车辆数量" align="center" prop="carNum" />
      <el-table-column label="车牌号码" align="center" prop="plateNum" />
      <el-table-column label="类型描述" align="center" prop="typeDesc" />
      <el-table-column label="车辆类型" align="center" prop="carType" />
      <el-table-column label="涉及人员数量" align="center" prop="peopleCnt" />
      <el-table-column label="人员伤亡  1是 0 否" align="center" prop="isHurt" />
      <el-table-column label="伤亡情况" align="center" prop="hurtDesc" />
      <el-table-column label="是否抛洒  1是 0 否" align="center" prop="isDrip" />
      <el-table-column label="是否起火 1是" align="center" prop="isFire" />
      <el-table-column label="危险品泄露 1是" align="center" prop="isDangerous" />
      <el-table-column label="是否路产损坏  1是 0否" align="center" prop="isDamage" />
      <el-table-column label="损坏情况" align="center" prop="damageDesc" />
      <el-table-column label="占有车道" align="center" prop="road" />
      <el-table-column label="断面车道数" align="center" prop="partRoad" />
      <el-table-column label="占用车道数" align="center" prop="effectRoad" />
      <el-table-column label="通知时间" align="center" prop="callTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.callTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="到场时间" align="center" prop="startTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.startTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="离场时间" align="center" prop="endTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.endTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="处理时间  自动计算" align="center" prop="handleTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.handleTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="现场工作记录" align="center" prop="handleDesc" />
      <el-table-column label="照片url" align="center" prop="picUrl" />
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="0未提交  1待改正  2 未完结 3待审核  4 完结" align="center" prop="status" />
      <el-table-column label="事故位置  路段起止桩号M" align="center" prop="accidentLocationM" />
      <el-table-column label="唯一业务号" align="center" prop="businessId" />
      <el-table-column label="处理人" align="center" prop="handler" />
      <el-table-column label="巡查路段id" align="center" prop="tRoadMainLineInfoId" />
      <el-table-column label="现场情况" align="center" prop="situation" />
      <el-table-column label="事故路段类型,1-主线路段2-互通匝道3-连接线4-其他" align="center" prop="lineType" />
      <el-table-column label="互通id" align="center" prop="interflowId" />
      <el-table-column label="互通名称" align="center" prop="interflowDesc" />
      <el-table-column label="匝道id" align="center" prop="rampId" />
      <el-table-column label="匝道名称" align="center" prop="rampDesc" />
      <el-table-column label="匝道编码" align="center" prop="rampCode" />
      <el-table-column label="连接线id" align="center" prop="linkId" />
      <el-table-column label="连接线名称" align="center" prop="linkDesc" />
      <el-table-column label="其他:位置描述" align="center" prop="locationDesc" />
      <el-table-column label="上报人" align="center" prop="uploader" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['roadProducts:tReportAccidentInfo:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['roadProducts:tReportAccidentInfo:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改事故处理上报表对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="主键" prop="id">
          <el-input v-model="form.id" placeholder="请输入主键" />
        </el-form-item>
        <el-form-item label="单位编号" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入单位编号" />
        </el-form-item>
        <el-form-item label="单位名称" prop="companyDesc">
          <el-input v-model="form.companyDesc" placeholder="请输入单位名称" />
        </el-form-item>
        <el-form-item label="中队ID" prop="orgId">
          <el-input v-model="form.orgId" placeholder="请输入中队ID" />
        </el-form-item>
        <el-form-item label="中队名称" prop="orgDesc">
          <el-input v-model="form.orgDesc" placeholder="请输入中队名称" />
        </el-form-item>
        <el-form-item label="记录时间" prop="reportTime">
          <el-date-picker clearable
            v-model="form.reportTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择记录时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="记录人" prop="reporter">
          <el-input v-model="form.reporter" placeholder="请输入记录人" />
        </el-form-item>
        <el-form-item label="巡查编号" prop="roadId">
          <el-input v-model="form.roadId" placeholder="请输入巡查编号" />
        </el-form-item>
        <el-form-item label="事故日期，默认当天" prop="accidentDate">
          <el-date-picker clearable
            v-model="form.accidentDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择事故日期，默认当天">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="事故时间" prop="accidentTime">
          <el-date-picker clearable
            v-model="form.accidentTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择事故时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="事故路段" prop="accidentRoad">
          <el-input v-model="form.accidentRoad" placeholder="请输入事故路段" />
        </el-form-item>
        <el-form-item label="事故方向" prop="accidentDir">
          <el-input v-model="form.accidentDir" placeholder="请输入事故方向" />
        </el-form-item>
        <el-form-item label="事故位置  路段起止桩号KM" prop="accidentLocationKm">
          <el-input v-model="form.accidentLocationKm" placeholder="请输入事故位置  路段起止桩号KM" />
        </el-form-item>
        <el-form-item label="车辆数量" prop="carNum">
          <el-input v-model="form.carNum" placeholder="请输入车辆数量" />
        </el-form-item>
        <el-form-item label="车牌号码" prop="plateNum">
          <el-input v-model="form.plateNum" placeholder="请输入车牌号码" />
        </el-form-item>
        <el-form-item label="类型描述" prop="typeDesc">
          <el-input v-model="form.typeDesc" placeholder="请输入类型描述" />
        </el-form-item>
        <el-form-item label="涉及人员数量" prop="peopleCnt">
          <el-input v-model="form.peopleCnt" placeholder="请输入涉及人员数量" />
        </el-form-item>
        <el-form-item label="人员伤亡  1是 0 否" prop="isHurt">
          <el-input v-model="form.isHurt" placeholder="请输入人员伤亡  1是 0 否" />
        </el-form-item>
        <el-form-item label="伤亡情况" prop="hurtDesc">
          <el-input v-model="form.hurtDesc" placeholder="请输入伤亡情况" />
        </el-form-item>
        <el-form-item label="是否抛洒  1是 0 否" prop="isDrip">
          <el-input v-model="form.isDrip" placeholder="请输入是否抛洒  1是 0 否" />
        </el-form-item>
        <el-form-item label="是否起火 1是" prop="isFire">
          <el-input v-model="form.isFire" placeholder="请输入是否起火 1是" />
        </el-form-item>
        <el-form-item label="危险品泄露 1是" prop="isDangerous">
          <el-input v-model="form.isDangerous" placeholder="请输入危险品泄露 1是" />
        </el-form-item>
        <el-form-item label="是否路产损坏  1是 0否" prop="isDamage">
          <el-input v-model="form.isDamage" placeholder="请输入是否路产损坏  1是 0否" />
        </el-form-item>
        <el-form-item label="损坏情况" prop="damageDesc">
          <el-input v-model="form.damageDesc" placeholder="请输入损坏情况" />
        </el-form-item>
        <el-form-item label="占有车道" prop="road">
          <el-input v-model="form.road" placeholder="请输入占有车道" />
        </el-form-item>
        <el-form-item label="断面车道数" prop="partRoad">
          <el-input v-model="form.partRoad" placeholder="请输入断面车道数" />
        </el-form-item>
        <el-form-item label="占用车道数" prop="effectRoad">
          <el-input v-model="form.effectRoad" placeholder="请输入占用车道数" />
        </el-form-item>
        <el-form-item label="通知时间" prop="callTime">
          <el-date-picker clearable
            v-model="form.callTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择通知时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="到场时间" prop="startTime">
          <el-date-picker clearable
            v-model="form.startTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择到场时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="离场时间" prop="endTime">
          <el-date-picker clearable
            v-model="form.endTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择离场时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="处理时间  自动计算" prop="handleTime">
          <el-date-picker clearable
            v-model="form.handleTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择处理时间  自动计算">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="现场工作记录" prop="handleDesc">
          <el-input v-model="form.handleDesc" placeholder="请输入现场工作记录" />
        </el-form-item>
        <el-form-item label="照片url" prop="picUrl">
          <el-input v-model="form.picUrl" placeholder="请输入照片url" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入备注" />
        </el-form-item>
        <el-form-item label="事故位置  路段起止桩号M" prop="accidentLocationM">
          <el-input v-model="form.accidentLocationM" placeholder="请输入事故位置  路段起止桩号M" />
        </el-form-item>
        <el-form-item label="唯一业务号" prop="businessId">
          <el-input v-model="form.businessId" placeholder="请输入唯一业务号" />
        </el-form-item>
        <el-form-item label="处理人" prop="handler">
          <el-input v-model="form.handler" placeholder="请输入处理人" />
        </el-form-item>
        <el-form-item label="巡查路段id" prop="tRoadMainLineInfoId">
          <el-input v-model="form.tRoadMainLineInfoId" placeholder="请输入巡查路段id" />
        </el-form-item>
        <el-form-item label="现场情况" prop="situation">
          <el-input v-model="form.situation" placeholder="请输入现场情况" />
        </el-form-item>
        <el-form-item label="互通id" prop="interflowId">
          <el-input v-model="form.interflowId" placeholder="请输入互通id" />
        </el-form-item>
        <el-form-item label="互通名称" prop="interflowDesc">
          <el-input v-model="form.interflowDesc" placeholder="请输入互通名称" />
        </el-form-item>
        <el-form-item label="匝道id" prop="rampId">
          <el-input v-model="form.rampId" placeholder="请输入匝道id" />
        </el-form-item>
        <el-form-item label="匝道名称" prop="rampDesc">
          <el-input v-model="form.rampDesc" placeholder="请输入匝道名称" />
        </el-form-item>
        <el-form-item label="匝道编码" prop="rampCode">
          <el-input v-model="form.rampCode" placeholder="请输入匝道编码" />
        </el-form-item>
        <el-form-item label="连接线id" prop="linkId">
          <el-input v-model="form.linkId" placeholder="请输入连接线id" />
        </el-form-item>
        <el-form-item label="连接线名称" prop="linkDesc">
          <el-input v-model="form.linkDesc" placeholder="请输入连接线名称" />
        </el-form-item>
        <el-form-item label="其他:位置描述" prop="locationDesc">
          <el-input v-model="form.locationDesc" placeholder="请输入其他:位置描述" />
        </el-form-item>
        <el-form-item label="上报人" prop="uploader">
          <el-input v-model="form.uploader" placeholder="请输入上报人" />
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
import { listTReportAccidentInfo, getTReportAccidentInfo, delTReportAccidentInfo, addTReportAccidentInfo, updateTReportAccidentInfo } from "@/api/roadProducts/tReportAccidentInfo";

export default {
  name: "TReportAccidentInfo",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 事故处理上报表表格数据
      tReportAccidentInfoList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyId: null,
        companyDesc: null,
        orgId: null,
        orgDesc: null,
        reportTime: null,
        reporter: null,
        accidentType: null,
        roadId: null,
        accidentDate: null,
        accidentTime: null,
        accidentRoad: null,
        accidentDir: null,
        accidentLocationKm: null,
        carNum: null,
        plateNum: null,
        typeDesc: null,
        carType: null,
        peopleCnt: null,
        isHurt: null,
        hurtDesc: null,
        isDrip: null,
        isFire: null,
        isDangerous: null,
        isDamage: null,
        damageDesc: null,
        road: null,
        partRoad: null,
        effectRoad: null,
        callTime: null,
        startTime: null,
        endTime: null,
        handleTime: null,
        handleDesc: null,
        picUrl: null,
        status: null,
        accidentLocationM: null,
        businessId: null,
        handler: null,
        tRoadMainLineInfoId: null,
        situation: null,
        lineType: null,
        interflowId: null,
        interflowDesc: null,
        rampId: null,
        rampDesc: null,
        rampCode: null,
        linkId: null,
        linkDesc: null,
        locationDesc: null,
        uploader: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        id: [
          { required: true, message: "主键不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询事故处理上报表列表 */
    getList() {
      this.loading = true;
      listTReportAccidentInfo(this.queryParams).then(response => {
        this.tReportAccidentInfoList = response.rows;
        this.total = response.total;
        this.loading = false;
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
        id: null,
        companyId: null,
        companyDesc: null,
        orgId: null,
        orgDesc: null,
        reportTime: null,
        reporter: null,
        accidentType: null,
        roadId: null,
        accidentDate: null,
        accidentTime: null,
        accidentRoad: null,
        accidentDir: null,
        accidentLocationKm: null,
        carNum: null,
        plateNum: null,
        typeDesc: null,
        carType: null,
        peopleCnt: null,
        isHurt: null,
        hurtDesc: null,
        isDrip: null,
        isFire: null,
        isDangerous: null,
        isDamage: null,
        damageDesc: null,
        road: null,
        partRoad: null,
        effectRoad: null,
        callTime: null,
        startTime: null,
        endTime: null,
        handleTime: null,
        handleDesc: null,
        picUrl: null,
        remark: null,
        status: null,
        accidentLocationM: null,
        businessId: null,
        handler: null,
        tRoadMainLineInfoId: null,
        situation: null,
        lineType: null,
        interflowId: null,
        interflowDesc: null,
        rampId: null,
        rampDesc: null,
        rampCode: null,
        linkId: null,
        linkDesc: null,
        locationDesc: null,
        uploader: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加事故处理上报表";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getTReportAccidentInfo(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改事故处理上报表";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateTReportAccidentInfo(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addTReportAccidentInfo(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除事故处理上报表编号为"' + ids + '"的数据项？').then(function() {
        return delTReportAccidentInfo(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('roadProducts/tReportAccidentInfo/export', {
        ...this.queryParams
      }, `tReportAccidentInfo_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
