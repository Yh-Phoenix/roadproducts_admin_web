// 清障救援管理
import request from '@/utils/request'
// 清障救援列表
export function delClearanceRescueList(data) {
  return request({
    url: '/roadProducts/clearanceRescue/remove/'+data,
    method: 'DELETE',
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
// 清障救援详情
export function getInfo(id) {
  return request({
    url: `/roadProducts/clearanceRescue/info/${id}`,
    method: 'get',
  })
}
// 清障救援管理新增
export function addClearanceRescue(data,url) {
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

// 修改开票状态
export function editInvoice(data) {
  return request({
    url: `/roadProducts/invoice/edit`,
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
// 回访提交
export function editHF(data) {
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