// 业务报表
import request from '@/utils/request'
// 路网巡查报表
export function getlistLWXCReport(data) {
  return request({
    url: '/roadProducts/businessReport/listLWXCReport',
    method: 'post',
    data: data
  })
}
// 涉路施工报表
export function getlistSLSGReport(data) {
  return request({
    url: '/roadProducts/businessReport/listSLSGReport',
    method: 'post',
    data: data
  })
}
// 清障救援报表
export function getlistQZJYReport(data) {
  return request({
    url: '/roadProducts/businessReport/listQZJYReport',
    method: 'post',
    data: data
  })
}
// 路产赔偿详情情况统计表
export function getlistPBCXQReport(data) {
  return request({
    url: '/roadProducts/businessReport/listPBCXQReport',
    method: 'post',
    data: data
  })
}
// 路产赔偿数量情况统计表
export function getlistPBCSLReport(data) {
  return request({
    url: '/roadProducts/businessReport/listPBCSLReport',
    method: 'post',
    data: data
  })
}