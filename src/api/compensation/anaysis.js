// 赔补偿管理
import request from '@/utils/request'

// 查询公司，默认获取当前用户公司  (用于路赔月报)
export function listGroupCompany(data) {
  return request({
    url: `system/dept/listGroupCompany`,
    method: 'get',
    params: data
  })
}

// 赔补偿分析-概要统计情况
export function getClaimTotalInfo(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/getClaimTotalInfo',
    method: 'post',
    data: data
  })
}

// 各公司赔偿情况统计
export function getCompensationStatistics(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/compensationStatistics',
    method: 'post',
    data: data
  })
}

// 各公司赔偿事件办理情况排名
export function getCompensationEventHandlingRanking(data) {
  return request({
    url: `/roadProducts/tReportClaimInfo/compensationEventHandlingRanking/${data.type}`,
    method: 'post',
    data: data
  })
}


// 赔补偿列表
export function getReportClaimList(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/reportClaimList',
    method: 'post',
    data: data
  })
}

//删除工单
export function removeWorkOrder(data) {
  return request({
    url: `/roadProducts/tReportClaimInfo/remove`,
    method: 'post',
    data: data
  })
}

// 赔补偿查询列表
// export function getReportClaimQueryList(data) {  
// 赔补偿查询
export function getclaimQueryList(data) {
  return request({ 
    url: '/roadProducts/tReportClaimInfo/claimQueryList',
    method: 'post',
    data: data
  })
}
// 赔补偿详细
export function getDetails(id) {
  return request({
    url: `/roadProducts/tReportClaimInfo/detail/${id}`,
    method: 'get'
  })
}
// 导出报表
export function exporttReportClaimInfo(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/export',
    method: 'post',
    // responseType: 'blob',
    data: data
  })
}
// 在线获取编辑文档
export function editOnlyOffice(id) {
  return request({
    url: `/onlyOffice/edit/${id}`,
    method: 'get'
  })
}

// 路赔查询
export function getRoadClaimInfo(data) {
  return request({
    url: `/roadProducts/tReportClaimInfo/query`,
    method: 'post',
    data
  })
}


// 路赔列表总计统计
export function getRoadClaimTotal(data) {
  return request({
    url: `/roadProducts/tReportClaimInfo/queryTotal`,
    method: 'post',
    data
  })
}

// 月报表
export function getmonthTotalStat(data) {
  return request({
    url: `/statistics/lp/monthTotalStat`,
    method: 'post',
    data
  })
}

// 月报公司列表是否点击确定
export function isComfirmMonthList(data){
  return request({
    url: `/statistics/lp/listCompany`,
    method: 'post',
    data
  })
}
// 月报公司确认
export function companyConfrim(data){
  return request({
    url: `/statistics/lp/submit`,
    method: 'post',
    data
  })
}

// 路赔分析-路赔基本情况、路赔事故类型占比、路赔路产类型占比、各公司路赔排名
export function statAnalysis(data){
  return request({
    url:`/statistics/lp/statAnalysis`,
    method:'post',
    data
  })
}

// 路赔分析-趋势分析
export function trendAnalysis(data,type){
  return request({
    url:`/statistics/lp/trendAnalysis/${type}`,
    method:'post',
    data
  })
}
// 路赔分析-基本情况明细
export function basicInfoAnalysis(data){
  return request({
    url:`/statistics/lp/basicInfoAnalysis`,
    method:'post',
    data
  })
}

// 路赔分析-事故类型清单
export function accidentTypeList(data){
  return request({
    url:`/statistics/lp/accidentTypeList`,
    method:'post',
    data
  })
}
// 路赔分析-路产损失清单
export function roadLossList(data){
  return request({
    url:`/statistics/lp/roadLossList`,
    method:'post',
    data
  })
}

// 修改配补偿费用申请
export function chaangeMoneyApply(data){
  return request({
    url:'/roadProducts/tReportClaimInfo/applyModifyAmount',
    method:'post',
    data
  })
}

// 审核通过修改费用
export function passChangeMoney(data){
    return request({
    url:'/roadProducts/tReportClaimInfo/approveModifyAmount',
    method:'post',
    data
  })
}