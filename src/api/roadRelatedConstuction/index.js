// 涉路施工管理
import request from '@/utils/request'
// 涉路施工分析
export function getRoadConstruct(data) {
  return request({
    url: '/roadProducts/roadConstruct/stat',
    method: 'post',
    data: data
  })
}

// 统计分析-涉路施工项目情况
export function getStatTotalList(data) {
  return request({
    url: '/statistics/sl/statTotalList',
    method: 'post',
    data: data
  })
}

// 按项目类型统计各公司涉路施工项目情况
export function getStatCompanyByType(data) {
  return request({
    url: '/statistics/sl/statCompanyByType',
    method: 'post',
    data: data
  })
}

// 涉路施工项目列表
export function getRoadConstructList(data) {
  return request({
    url: '/roadProducts/roadConstruct/list',
    method: 'post',
    data: data
  })
}

// 涉路施工工单删除
export function removeWorkOrder(data) {
  return request({
    url: '/roadProducts/roadConstruct/remove',
    method: 'DELETE',
    data: data
  })
}

// 基础数据填报
export function saveRoadConstruct(data) {
  return request({
    url: '/roadProducts/roadConstruct/save',
    method: 'post',
    data: data
  })
}
// 审核涉路施工项目列表
export function getlistHandle(data) {
  return request({
    url: '/roadProducts/roadConstruct/listHandle',
    method: 'post',
    data: data
  })
}
// 详情
export function getRoadInfo(businessId) {
  return request({
    url: `/roadProducts/roadConstruct/${businessId}`,
    method: 'get'
  })
}
// 材料提交
export function materialSubmit(data) {
  return request({
    url: '/roadProducts/roadConstruct/materialSubmit',
    method: 'post',
    data: data
  })
}
// 更新状态
export function updateStatus(data) {
  return request({
    url: '/roadProducts/roadConstruct/updateStatus',
    method: 'post',
    data: data
  })
}

// 更新状态(工单审核)
export function reviewSubmit(data) {
  return request({
    url: 'roadProducts/roadConstruct/reviewSubmit',
    method: 'post',
    data: data
  })
}

// 统计分析-项目数、赔偿收入
export function tatisticsTotal(data) {
  return request({
    url: '/statistics/sl/total',
    method: 'post',
    data: data
  })
}
// 统计分析-涉路施工项目情况统计
export function statisticsCompanyStat(data) {
  return request({
    url: '/statistics/sl/companyStat',
    method: 'post',
    data: data
  })
}
// 统计分析-各公司涉路施工项目情况排名
export function statisticscompanyRank(data) {
  return request({
    url: '/statistics/sl/companyRank',
    method: 'post',
    data: data
  })
}
//统计分析-涉路施工项目类型占比
export function statistiStatTypeRatio(data) {
  return request({
    url: '/statistics/sl/statTypeRatio',
    method: 'post',
    data: data
  })
}
// 统计分析-涉路施工已办理未办理占比
export function statistiStatTypeCount(data) {
  return request({
    url: '/statistics/sl/statTypeCount',
    method: 'post',
    data: data
  })
}
// 涉路施工撤回
export function returnRoadConstuction(id){
  return request({
    url:`/roadProducts/roadConstruct/withdraw/${id}`,
    method:'patch'
  })
}