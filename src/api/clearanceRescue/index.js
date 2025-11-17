// 清障救援管理
import request from '@/utils/request'

//获取计算清障服务费
export function getCalculateCosts(data) {
  return request({
    url: `/roadProducts/clearanceRescueCost/getCalculateCosts`,
    method: 'POST',
    data
  })
}

//根据被救援车辆类型和救援车辆类型获取超出里程费用
export function getCostParams(data) {
  return request({
    url: `/roadProducts/clearanceRescueCost/getCostParams`,
    method: 'POST',
    data
  })
}


//只获取公司列表
export function getCompanyList() {
  return request({
    url: `/system/dept/list?type=1&isFilter=false`,
    method: 'get',
  })
}


//清障救援-补录数据
export function updateData(data) {
  return request({
    url: `/roadProducts/clearanceRescue/updateData`,
    method: 'post',
    data
  })
}


//生成清障记录
export function generateClearanceRecord(id) {
  return request({
    url: `/roadProducts/clearanceRescue/generateClearanceRecord/${id}`,
    method: 'get',
  })
}

//系统计算清障服务费
export function getCostCount(data) {
  return request({
    url: `/roadProducts/clearanceRescueCost/getCostCount`,
    method: 'POST',
    data
  })
}


//修改清障救援(新修改清障工单详情接口)
export function clearanceRescue_v1Edit(data) {
  return request({
    // url: `/roadProducts/clearanceRescue_v1/edit`,
    // method: 'POST',
    url: `/roadProducts/clearanceRescue/update`,
    method: 'post',
    data
  })
}

//获取部门及部门下的中队集合
export function getDepartmentAndSquadron({ ancestors }) {
  return request({
    url: `/system/dept/getOrgTree?ancestors=${ancestors}&isFilter=false`,
    method: 'get',
  })
}

//修改附件
export function editAttachment(data) {
  return request({
    url: `/roadProducts/standardization/edit`,
    method: 'post',
    data
  })
}

// 取消清障救援工单
export function cancelClearanceRescueList(data) {
  return request({
    url: `/roadProducts/clearanceRescue/cancel/${data.id}`,
    method: 'post',
    data: {
      cancelReason: data.cancelReason
    }
  })
}

// 删除清障救援列表
export function delClearanceRescueList(data) {
  return request({
    url: '/roadProducts/clearanceRescue/remove?ids=' + data,
    method: 'DELETE',
  })
}
// 删除列表数据
export function delClearanceRescueList1(data) {
  return request({
    url: '/roadProducts/clearanceRescue/remove',
    method: 'post',
    data
  })
}
// 清障救援列表
export function getClearanceRescueList(data) {
  return request({
    url: '/roadProducts/clearanceRescue/list',
    method: 'post',
    data: data
  })
}
// 清障救援列表查询
export function getClearanceRescueQuery(data) {
  return request({
    url: '/roadProducts/clearanceRescue/query',
    method: 'post',
    data: data
  })
}
// 清障服务审核列表
export function getClearanceRescueSHList(data) {
  return request({
    url: '/roadProducts/clearanceRescue/shList ',
    method: 'post',
    data: data
  })
}

// 清障救援详情(用于其他车辆配合)
export function getIddnfoByParentId(parentId) {
  return request({
    url: `/roadProducts/clearanceRescue/infoByParentId/${parentId}`,
    method: 'get',
  })
}

// 清障救援详情
export function getInfo(id) {
  return request({
    url: `/roadProducts/clearanceRescue/info/${id}`,
    method: 'get',
  })
}
// 修改清障记事
export function changeReCord(data) {
  return request({
    url: '/roadProducts/clearanceRescue/saveClearanceRecord',
    data,
    method: "post"
  })
}
// 清障救援管理新增
export function addClearanceRescue(data, url) {
  return request({
    url: `/roadProducts/clearanceRescue/${url}`,
    method: 'post',
    data: data
  })
}
// 清障救援分析
export function reqGetCount(data) {
  return request({
    url: `/clearanceRescue/count/getCount`,
    method: 'post',
    data: data
  })
}
// 开票信息管理
export function getInvoiceList(data) {
  return request({
    url: `/roadProducts/invoice/list`,
    method: 'post',
    data: data
  })
}
// 修改清障工单status状态
export function updateStatus(data) {
  return request({
    url: `roadProducts/clearanceRescue/updateStatus`,
    method: 'post',
    data: data
  })
}

// 新增 修改 删除开票三合一
export function changeInvoice(data, type) {
  return request({
    url: `/roadProducts/invoice/${type}`,
    method: 'post',
    data: data
  })
}


// 新增开票
export function addInvoice(data) {
  return request({
    url: `/roadProducts/invoice/add`,
    method: 'post',
    data: data
  })
}


// 开票详情
export function invoiceInfo(id) {
  return request({
    url: `/roadProducts/invoice/info/${id}`,
    method: 'get',
  })
}


// 修改开票状态
export function editInvoice(data) {
  return request({
    url: `/roadProducts/invoice/edit`,
    method: 'post',
    data: data
  })
}

// 删除开票状态
export function delInvoice(data) {
  return request({
    url: `/roadProducts/invoice/remove`,
    method: 'post',
    data: data
  })
}

// 工单回访
export function getgdList(data) {
  return request({
    url: `/roadProducts/clearanceRescue/gdList`,
    method: 'post',
    data: data
  })
}
// 回访提交(详情编辑)
export function editHF(data) {
  return request({
    // url: `/roadProducts/clearanceRescue/edit`,
    // method: 'post',
    url: `/roadProducts/clearanceRescue/update`,
    method: 'post',
    data: data
  })
}
//编辑接口
export function editClear(data) {
  return request({
    url: `/roadProducts/clearanceRescue/edit`,
    method: 'post',
    data: data
  })
}

// 回退
export function fallback(data) {
  return request({
    url: `/roadProducts/clearanceRescue/ht`,
    method: 'post',
    data: data
  })
}
// 回退信息 
export function fallbackInformation(data) {
  return request({
    url: `/roadProducts/workOrderReturn/list`,
    method: 'post',
    data: data
  })
}
// 清障救援-统计分析
export function statAnalysis(data) {
  return request({
    url: `/roadProducts/clearanceRescue/statAnalysis`,
    method: 'post',
    data: data
  })
}

// 清障救援统计分析-清障救援情况
export function clearRescuePosition(data) {
  return request({
    url: `/statistics/qz/statTotalList`,
    method: 'post',
    data: data
  })
}

// 清障救援统计分析-出发率、到达率、平均作业时间
export function getAverageTime(data) {
  return request({
    url: `/statistics/qz/statRateList`,
    method: 'post',
    data: data
  })
}
// 清障救援统计分析-各公司清障救援情况统计
export function getStatTypeList(data) {
  return request({
    url: `/statistics/qz/companyStat`,
    method: 'post',
    data: data
  })
}
// 清障救援-趋势分析
export function trendAnalysis(data) {
  return request({
    url: `/statistics/qz/trendAnalysis`,
    method: 'post',
    data: data
  })
}

// 新增保存清障救援节点
export function addNode(data) {
  return request({
    url: `/roadProducts/clearanceRescueNode/add`,
    method: 'post',
    data: data
  })
}



// 清障救援获取待申诉数量
export function toAppeal() {
  return request({
    url: `/roadProducts/clearanceRescue/toAppeal`,
    method: 'get',
  })
}

// 清障救援提交申诉反馈
export function submitFeedback(data) {
  return request({
    url: `/roadProducts/clearanceRescue/submitFeedback`,
    method: 'post',
    data
  })
}

// 清障救援到达超时原因上传
export function uploadOverTime(data) {
  return request({
    url: `/roadProducts/clearanceRescue/arrivalRate/attachUpload`,
    method: 'post',
    data
  })
}
// 清障救援补录附件上传
export function uploadRecord(data) {
  return request({
    url: `/roadProducts/clearanceRescue/mendData/attachUpload`,
    method: 'post',
    data
  })
}
// 清障救援出发超时原因上传
export function uploadStartTime(data) {
  return request({
    url: `/roadProducts/clearanceRescue/departureRate/attachUpload`,
    method: 'post',
    data
  })
}





// 清障救援到达超时原因删除
export function deleteOverTime(data) {
  return request({
    url: `/roadProducts/clearanceRescue/arrivalRate/attachDelete`,
    method: 'delete',
    data
  })
}


// 清障救援出发超时审核
export function auditStart(data){
  return request({
    url: `/roadProducts/clearanceRescue/departureRate/review`,
    method: 'post',
    data
  })
}

// 清障救援到达超时审核
export function auditArrive(data){
  return request({
    url: `/roadProducts/clearanceRescue/arrivalRate/review`,
    method: 'post',
    data
  })
}

// 清障救援补录审核
export function auditRecord(data){
  return request({
    url: `/roadProducts/clearanceRescue/mendData/review`,
    method: 'post',
    data
  })
}

// 清障救援更新时间接口
export function updateTime(data){
  return request({
    url: `/roadProducts/clearanceRescue/updateTime/update`,
    method: 'post',
    data
  })
}

// 清障救援列表补录修改按钮
export function changeTimeSwitch(id){
  return request({
    url: `/roadProducts/clearanceRescue/updateTime/status/${id}`,
    method: 'post',
  })
}