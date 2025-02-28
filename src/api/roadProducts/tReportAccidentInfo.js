import request from '@/utils/request'

// 查询事故处理上报表列表
export function listTReportAccidentInfo(query) {
  return request({
    url: '/roadProducts/tReportAccidentInfo/list',
    method: 'get',
    params: query
  })
}

// 查询事故处理上报表详细
export function getTReportAccidentInfo(id) {
  return request({
    url: '/roadProducts/tReportAccidentInfo/' + id,
    method: 'get'
  })
}

// 新增事故处理上报表
export function addTReportAccidentInfo(data) {
  return request({
    url: '/roadProducts/tReportAccidentInfo',
    method: 'post',
    data: data
  })
}

// 修改事故处理上报表
export function updateTReportAccidentInfo(data) {
  return request({
    url: '/roadProducts/tReportAccidentInfo',
    method: 'put',
    data: data
  })
}

// 删除事故处理上报表
export function delTReportAccidentInfo(id) {
  return request({
    url: '/roadProducts/tReportAccidentInfo/' + id,
    method: 'delete'
  })
}

// 新增保存配补偿处理上报表
export function addTReportClaimInfo(data, url) {
  return request({
    url: '/roadProducts/tReportClaimInfo/' + url,
    method: 'post',
    data: data
  })
}
// 配补偿详情
export function detailTReportClaimInfo(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/detail/' + data,
    method: 'get',
  })
}
// 配补偿详情-图片
export function detailImgsTReportClaimInfo(data) {
  return request({
    url: '/roadProducts/attach/image/' + data,
    method: 'get',
  })
}
// 配补偿文件上传
export function reqDocHandler(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/docHandler',
    method: 'post',
    data: data
  })
}
// 配补偿处理列表
export function reqClaimHandleList(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/claimHandleList',
    method: 'post',
    data: data
  })
}
// 配补偿处理列表-审核
export function reqUpdateStatus(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/updateStatus',
    method: 'post',
    data: data
  })
}

// 路赔-审核 路赔办结|路赔缴费|路赔验收
export function approval(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo/approval',
    method: 'post',
    data: data
  })
}

// 查询事故路段列表
export function getMainRoadInfoList(data) {
  return request({
    url: '/roadProducts/mainRoadInfo/list',
    method: 'post',
    data: data
  })
}
// 按类型获取道路信息
export function getlistRoadInfoByType(data) {
  return request({
    url: '/roadProducts/mainRoadInfo/listRoadInfoByType',
    method: 'post',
    data: data
  })
}
// 按关键字模糊查询物品
export function getkeywordItem(data) {
  return request({
    url: `/roadProducts/tReportClaimInfo/keywordItem?keyword=${data ? data : ''}`,
    method: 'get',
    data: data
  })
}
// 获取模板列表
export function getlistTemplates(data) {
  return request({
    url: `/roadProducts/attach/listTemplates?type=${data}`,
    method: 'get',
    data: data
  })
}
// 创建模板副本
export function getonlyOfficeCopy(fileId) {
  return request({
    url: `/onlyOffice/copy/${fileId}`,
    method: 'get'
  })
}
// 导出清单
export function exportLossesInfo(data) {
  return request({
    url: `/roadProducts/tReportClaimInfo/exportLossesInfo/${data.businessId}`,
    method: 'get',
    data
  })
}
// 获取文书模板
export function getDocTemplate(docCode){
  return request({
    url:`/roadProducts/pbcDocData/download/template/${docCode}`,
    method:'get',
  })
}

// 修改路赔工单
export function edittReportAccident(data){
  return request({
    url:`/roadProducts/tReportClaimInfo/edit`,
    method:'post',
    data
  })
}

// 获取养护站区数据
export function getConserveList(data){
  return request({
    url:`/roadProducts/maintainSystem/listMaintainStationArea`,
    method:'post',
    data
  })
}


// 推送恢复通知单到养护
export function pushNotice(data){
  return request({
    url:`/roadProducts/maintainSystem/pushNoticeDocData`,
    method:'post',
    data
  })
}

// 推送恢复验收单到养护
export function pushYsdNotice(data){
  return request({
    url:`/roadProducts/maintainSystem/pushAcceptanceDocData`,
    method:'post',
    data
  })
}