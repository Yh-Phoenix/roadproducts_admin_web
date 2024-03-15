import request from '@/utils/request'
// 值班人员工单列表
export function workOrderList(data) {
  return request({
    url: `/roadProducts/clearanceRescue/workOrderList`,
    method: 'post',
    data: data
  })
}