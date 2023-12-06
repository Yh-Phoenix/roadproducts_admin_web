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
    url: '/roadProducts/roadConstruct/remove/{businessId}',
    method: 'post',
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