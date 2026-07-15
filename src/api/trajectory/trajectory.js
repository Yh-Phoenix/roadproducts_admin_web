import request from '@/utils/request'

// 查询生成表数据
export function listTable(data) {
  return request({
    url: '/roadProducts/maintainSystem/patrolFlood/List',
    method: 'post',
      data:data
  })
}

export function gpsList(data) {
  return request({
    url: '/roadProducts/maintainSystem/patrolFlood/gpsList',
    method: 'post',
      data:data
  })
}

