import request from '@/utils/request'
// 赔补偿统计
export function getClaim(data) {
  return request({
    url: `/index/count/getClaim`,
    method: 'POST',
    data: data
  })
}
// 涉路施工统计
export function getRoadConstruct(data) {
  return request({
    url: `/index/count/getRoadConstruct`,
    method: 'POST',
    data: data
  })
}
// 统计城市
export function getStatCity(data) {
  return request({
    url: `/index/count/statCity`,
    method: 'POST',
    data: data
  })
}
// 统计清账救援巡查任务数量
export function getCount(data) {
  return request({
    url: `/index/count/getCount`,
    method: 'POST',
    data: data
  })
}
// 查询区划列表
export function getListRegions(data) {
  return request({
    url: `/roadProducts/gps/listRegions`,
    method: 'POST',
    data: data
  })
}
// 查询车辆列表
export function getListVehicles(data) {
  return request({
    url: `/roadProducts/gps/listVehicles`,
    method: 'POST',
    data: data
  })
}
// 查询最新车辆信息列表
export function getListLatestInfos(data) {
  return request({
    url: `/roadProducts/gps/listLatestInfos`,
    method: 'POST',
    data: data
  })
}
// 查询最新车辆信息列表
export function getinWorkOrder(data) {
  return request({
    url: `/index/count/inWorkOrder`,
    method: 'get',
    data: data
  })
}
// 获取进行中任务中的车辆
export function getInWorkVehicleList(data) {
  return request({
    url: `/index/count/getInWorkVehicle`,
    method: 'get',
    data: data
  })
}
// 实时定位查询-查询指定车辆编号的最新定位
export function getFindLatestGps(vehicleIndexCode) {
  return request({
    url: `/roadProducts/gps/findLatestGps/${vehicleIndexCode}`,
    method: 'get'
  })
}
// 批量新增车辆-历史定位
export function setGpsList(data) {
  return request({
    url: `/roadProducts/gps/addList`,
    method: 'post',
    data
  })
}
//查询车辆历史定位
export function searchStory(data){
  return request({
    url:'/roadProducts/gps/list',
    method:'post',
    data
  })
}

// 车辆实时定位
export function searchNow(data){
  return request({
    url:'/roadProducts/gps/findHistoryGpsByVehiclePlate',
    method:'post',
    data
  })
}
