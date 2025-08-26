import request from '@/utils/request'


// 车辆维保提醒
export function vehicleMaintenanceRemind(data) {
  return request({
    url: `/index/count/vehicleMaintenanceRemind`,
    method: 'POST',
    data: data
  })
}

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
export function getInWorkVehicleList(obj) {
  return request({
    url: `/index/count/getInWorkVehicle?companyId=${obj.companyId?obj.companyId:""}`,
    method: 'get',
    // data: data
  })
}
// 实时定位查询-查询指定车辆编号的最新定位（去掉-只有laneRouteMap轨迹页中获取速度用到) 
export function getFindLatestGps(vehicleIndexCode) {
  return request({
    url: `/roadProducts/gps/findLatestGps/${vehicleIndexCode}`,
    method: 'get'
  })
}
// 批量新增车辆-历史定位(弃用)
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

// 首页路网巡查
export function xcTotal(data){
  return request({
    url:'/statistics/index/xcTotal',
    method:'post',
    data
  })
}

// 首页清障救援
export function qzTotal(data){
  return request({
    url:'/statistics/index/qzTotal',
    method:'post',
    data
  })
}

// 首页赔补偿数据
export function lpTotal(data){
  return request({
    url:'/statistics/index/lpTotal',
    method:'post',
    data
  })
}

// 首页赔补偿列表数据
export function pbTotal(data){
  return request({
    url:'/statistics/index/pbTotal',
    method:'post',
    data
  })
}

// 首页涉路施工数据
export function slTotal(data){
  return request({
    url:'/statistics/index/slTotal',
    method:'post',
    data
  })
}


// 获取在线人数和总登录次数
export function onlineAndLoginNumber(){
  return request({
    url:'/monitor/online/onlineAndLoginNumber',
    method:'get',
  })
}

// 登录人数列表
export function getOnlinePerson(data){
  return request({
    url:'/monitor/logininfor/statDeptLoginCnt',
    method:'post',
    data
  })
}