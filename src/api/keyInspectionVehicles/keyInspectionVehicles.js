import request from '@/utils/request'


// 查询重点查验信息
export function listrecord(query) {
    return request({
      url: '/vehicles/listrecord',
      method: 'get',
      params: query
    })
}


// 经常通行的收费站
export function passStation(query) {
    return request({
      url: '/vehicles/passstation',
      method: 'get',
      params: query
    })
}

// 年里程趋势图表
export function listselmileage(query) {
    return request({
      url: '/vehicles/listselmileage',
      method: 'get',
      params: query
    })
}

// 月里程趋势图表
export function selmileagetrendbyday(query) {
    return request({
      url: '/vehicles/selmileagetrendbyday',
      method: 'get',
      params: query
    })
}

// 年计费金额趋势图表
export function listselmoney(query) {
    return request({
      url: '/vehicles/listselmoney',
      method: 'get',
      params: query
    })
}

// 月计费金额趋势图表
export function selmoneybyday(query) {
    return request({
      url: '/vehicles/selmoneybyday',
      method: 'get',
      params: query
    })
}

// 运输品种占比
export function transportproportion(query) {
    return request({
      url: '/vehicles/transportproportion',
      method: 'get',
      params: query
    })
}

// 不合格原因及次数所占百分比
export function failreason(query) {
    return request({
      url: '/vehicles/failreason',
      method: 'get',
      params: query
    })
}

// 绿通合格率
export function numbersum(query) {
    return request({
      url: '/vehicles/numbersum',
      method: 'get',
      params: query
    })
}

// 车辆运输货物重量趋势分析图表
export function selweight(query) {
    return request({
      url: '/vehicles/selweight',
      method: 'get',
      params: query
    })
}

// 车辆检测次数
export function carfrequency(query) {
    return request({
      url: '/vehicles/carfrequency',
      method: 'get',
      params: query
    })
}

// 修改重点查验车辆
export function add(data) {
  return request({
    url: '/vehicles',
    method: 'post',
    data: data
  })
}

// 车辆检测次数
export function del(query) {
  return request({
    url: '/vehicles/del',
    method: 'get',
    params: query
  })
}

// 查询滚动重点查验车辆列表
export function rolllist(query) {
  return request({
    url: '/vehicles/rolllist',
    method: 'get',
    params: query
  })
}