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
// 路产数量统计报表
export function getRoadNumReport(data){
  return request({
    url:'/roadProducts/businessReport/statRoadAssetCount',
    method:'post',
    data
  })
}
// 路产里程统计报表
export function getRoadMileageReport(data){
  return request({
    url:'/roadProducts/businessReport/statRoadMileage',
    method:'post',
    data
  })
}
//  车辆数量统计报表
export function getCarNumReport(data){
  return request({
    url:'/roadProducts/businessReport/statVehicleCount',
    method:'post',
    data
  })
}
//  车辆年限和里程统计报表
export function getCarMileage(data){
  return request({
    url:'/roadProducts/businessReport/statVehicleAgeAndMileage',
    method:'post',
    data
  })
}
// 人员统计报表
export function gerPersonReport(data){
  return request({
    url:'/roadProducts/businessReport/statPerson',
    method:'post',
    data
  })
}

// 机构报表
export function getDeptReport(data){
  return request({
    url:'/roadProducts/businessReport/statDept',
    method:'post',
    data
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
// 附属设施统计表
export function getDeviceReport(data){
  return request({
    url:'/roadProducts/businessReport/statRoadAccessory',
    method:'post',
    data
  })
}
// 根据部门id获取路段列表
export function getRoadList(data){
  return request({
    url:'/roadProducts/mainRoadInfo/list',
    method:'post',
    data
  })
}

// 月度分析报表列表
export function monthAnalysisReportList(data={}){
  return request({
    url:'/statistics/monthAnalysisReport/list',
    method:'post',
    data
  })
}

