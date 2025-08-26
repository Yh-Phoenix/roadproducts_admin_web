import request from '@/utils/request'
// 值班人员工单列表
export function workOrderList(data={}) {
  return request({
    url: `/roadProducts/clearanceRescue/workOrderList`,
    method: 'post',
    data: data
  })
}

// 提交是否有可用资源
export function availableResource(data) {
    return request({
      // url: `/roadProducts/clearanceRescue/availableResource`,
      url: `/roadProducts/clearanceRescue`,
      method: 'post',
      data: data
    })
  }
  
// 提交是否有可用资源
export function workOrderCancel(data) {
  return request({
    url: `/roadProducts/clearanceRescue/workOrderCancel`,
    method: 'PATCH',
    data: data
  })
}


