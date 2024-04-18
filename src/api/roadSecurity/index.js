// 路网巡查管理
import request from '@/utils/request'
// 路网巡查分析
export function getGsCountList(data) {
  return request({
    url: '/roadProducts/roadCount/countList',
    method: 'post',
    data: data
  })
}

// 获取车辆列表树
export function getVehicleTreeSelect(data = {}) {
  return request({
    url: '/index/count/vehicleTreeSelect',
    method: 'post',
    data: data
  })
}
// 获取车辆信息
export function getVehicleInfoList(data = {}) {
  return request({
    url: '/roadProducts/tVehicleInfo/list',
    method: 'post',
    data: data
  })
}


// 取消
export function cancelTReportRoadInfoRemove(data) {
  return request({
    url: `/roadProducts/tReportRoadInfo/cancel/${data.id}`,
    method: 'PATCH',
    data: {
      cancelReason: data.cancelReason
    }
  })
}

// 巡查任务列表
export function getList(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/list',
    method: 'post',
    data: data
  })
}
// 路网查询列表
export function getcxList(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/cxList',
    method: 'post',
    data: data
  })
}
// 路网处理列表
export function getclList(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/clList',
    method: 'post',
    data: data
  })
}
// 巡查详情
export function gettReportRoadInfo(data) {
  return request({
    url: `/roadProducts/tReportRoadInfo/info/${data}`,
    method: 'get',
  })
}
// 巡查任务上报
export function addReportInfo(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/add',
    method: 'post',
    data: data
  })
}
// 巡查查询处理审批
export function reqjt(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/edit',
    method: 'post',
    data: data
  })
}
// 巡查任务上报编辑
export function editReportInfo(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/edit',
    method: 'post',
    data: data
  })
}
// 进行中的巡查任务
export function reqInWorkOrder() {
  return request({
    url: '/index/count/inWorkOrder',
    method: 'get',
  })
}
// 车辆信息code
export function reqFindVehicleInfo(data) {
  return request({
    url: `/roadProducts/gps/findVehicleInfo/${data}`,
    method: 'get',
  })
}
// 车辆信息data
export function reqListLatestInfos(data) {
  return request({
    url: `/roadProducts/gps/listLatestInfos`,
    method: 'post',
    data: data
  })
}
// 监控点信息
export function reqFindCameraPage(data) {
  return request({
    url: `/roadProducts/gps/findCameraPage`,
    method: 'post',
    data: data
  })
}

// 根据车牌号获取车辆信息
export function getFindVehicleInfo(data) {
  return request({
    url: `/roadProducts/gps/findVehicleInfo`,
    method: 'post',
    data: data
  })
}


// 根据设备编号获取流
export function getFindUrl(cameraIndexCode) {
  return request({
    url: `/roadProducts/gps/viewPreview/${cameraIndexCode}`,
    method: 'get',
  })
}


// 根据车辆id获取
export function getFindVehicleByIndexCode(indexCode) {
  return request({
    url: `/roadProducts/gps/findVehicleByIndexCode/${indexCode}`,
    method: 'get',
  })
}

// 删除工单
export function reqTReportRoadInfoRemove(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/remove',
    method: 'DELETE',
    data:data
  })
}
// 删除工单
export function reqTRoadProductsGpsLs(data) {
  return request({
    url: `/roadProducts/gps/list`,
    method: 'post',
    data
  })
}

// 回退
export function fallback(data) {
  return request({
    url: `/roadProducts/tReportRoadInfo/ht`,
    method: 'post',
    data: data
  })
}

// 查询集团路网巡查业务上报表列表
// 获取路网分析五个卡片的值
export function getIconlist(data) {
  return request({
    url: `/roadProducts/roadCount/stat`,
    method: 'post',
    data: data
  })
}

// 路网巡查-统计分析-统计总数
export function getStatTotal(data) {
  return request({
    url: `/roadProducts/tReportRoadInfo/statTotal`,
    method: 'post',
    data: data
  })
}

// 路网巡查-统计分析-列表查询
export function getStatList(data) {
  return request({
    url: `/roadProducts/tReportRoadInfo/statList`,
    method: 'post',
    data: data
  })
}

// 路网巡查查询列表接口
export function getQueryList(data) {
  return request({
    url: `/roadProducts/tReportRoadInfo/query`,
    method: 'post',
    data: data
  })
}



// 根据设备编号获取流
export function videoStart_py(plate) {
  return request({
    url: `/roadProducts/gps/videoStart_py/${plate}`,
    method: 'get',
  })
}

// 根据设备编号获取流
export function videoStop_py(plate) {
  return request({
    url: `/roadProducts/gps/videoStop_py/${plate}`,
    method: 'get',
  })
}