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
    method: 'post',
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
// 巡查查询处理审核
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

// 监控点信息
export function reqFindCameraPage(data) {
  return request({
    url: `/roadProducts/gps/findCameraPage`,
    method: 'post',
    data: data
  })
}








// 删除工单
export function reqTReportRoadInfoRemove(data) {
  return request({
    url: '/roadProducts/tReportRoadInfo/remove',
    method: 'post',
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

// 根据车牌获取通道(如果是海康视频)
export function getChannels(plateNumber) {
  return request({
    url: `/roadProducts/gps/channels/${plateNumber}`,
    method: 'get',
  })
}

//救援协会获取通道
export function getSaveChannels(plateNumber,vehiclelndexCode,devicePlatform) {
  return request({
    url: `/roadProducts/gps/channels/${plateNumber}?vehiclelndexCode=${vehiclelndexCode}&devicePlatform=${devicePlatform}`,
    method: 'get',
  })
}
// 获取播放地址
export function getPlayStart(data) {
  return request({
    url: `/roadProducts/gps/playStart`,
    method: 'post',
    data
  })
}


// 路保h5获取播放地址
export function getPreviewURLs(data) {
  return request({
    url: `/api/video/v1/cameras/previewURLs`,
    method: 'post',
    data
  })
}

// 控制云台
export function ptzControl(url,data) {
  return request({
    method: 'post',
    url,
    data
  })
}

// 路网月报
export function getMonthStat(data){
  return request({
    url: `/statistics/xc/monthTotalStat`,
    method: 'post',
    data
  })
}

// 巡查补录附件
export function mendDataUpload(data){
  return request({
    url: `/roadProducts/tReportRoadInfo/mendData/attachUpload`,
    method: 'post',
    data
  })
}

// 巡查补录附件审核
export function auditRecord(data){
  return request({
    url: `/roadProducts/tReportRoadInfo/mendData/review`,
    method: 'post',
    data
  })
}

// 巡查率提交
export function patrolRateSubmit(data){
  return request({
    url: `/statistics/xc/patrolRateSubmit`,
    method: 'post',
    data
  })
}

// 巡查率审核列表
export function patrolRatePendingReview(data){
  return request({
    url: `/statistics/xc/patrolRatePendingReview`,
    method: 'post',
    data
  })
}

// 巡查率审核
export function patrolRateReview(data){
  return request({
    url: `/statistics/xc/patrolRateReview`,
    method: 'post',
    data
  })
}

// 是否能够补录开关接口
export function updateTime(id){
  return request({
    url: `/roadProducts/tReportRoadInfo/updateTime/status/${id}`,
    method: 'post',
  })
}

// 修改时间接口
export function changeTime(data){
  return request({
    url: `/roadProducts/tReportRoadInfo/updateTime/update`,
    method: 'post',
    data
  })
}


// 汛期推送
export function pushFloodSeason(id) {
  return request({
    url: `/roadProducts/tReportRoadInfo/pushFloodSeason/${JSON.parse(id)}`,
    method: 'get',
  })
}