import request from '@/utils/request'

// 查询配补偿处理上报表列表
export function listTReportClaimInfo(query) {
  return request({
    url: '/roadProducts/tReportClaimInfo/list',
    method: 'get',
    params: query
  })
}

// 查询配补偿处理上报表详细
export function getTReportClaimInfo(id) {
  return request({
    url: '/roadProducts/tReportClaimInfo/' + id,
    method: 'get'
  })
}

// 新增配补偿处理上报表
export function addTReportClaimInfo(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo',
    method: 'post',
    data: data
  })
}

// 修改配补偿处理上报表
export function updateTReportClaimInfo(data) {
  return request({
    url: '/roadProducts/tReportClaimInfo',
    method: 'put',
    data: data
  })
}

// 删除配补偿处理上报表
export function delTReportClaimInfo(id) {
  return request({
    url: '/roadProducts/tReportClaimInfo/' + id,
    method: 'delete'
  })
}

//赔补偿文件文书上传
export function saveDoc(businessId,docCode,data){
  return request({
    url:`/roadProducts/pbcDocData/saveDoc/${businessId}/${docCode}`,
    method:'post',
    data
  })
}


// 赔补偿文书详情
export function detailDoc(businessId,docCode){
  return request({
    url:`/roadProducts/pbcDocData/docDetails/${businessId}/${docCode}`,
    method:'get'
  })
}

// 赔补偿文书下载
export function downLoadDoc(businessId,docCode){
  return request({
    url:`/roadProducts/pbcDocData/downloadDoc/${businessId}/${docCode}`,
    method:'get'
  })
}



//获取赔补偿文书全部数据
export function getAllDocData(businessId){
  return request({
    // url:`/roadProducts/pbcDocData/getAll/${businessId}`,
    url:`/roadProducts/roadDoc/getAll/${businessId}`,
    method:'get'
  })
}

// 获取赔补偿文书全部数据(旧版)
export function getOldAllDoc(businessId){
  return request({
    url:`/roadProducts/pbcDocData/getAll/${businessId}`,
    method:'get'
  })
}


// 下载所有赔补偿文件
export function AllDocDown(){
  return request({
    url:`/roadProducts/pbcDocData/downloadAll/${businessId}`,
    method:'get'
  })
}

// 生成勘验记录
export function CreateRe(businessId,docCode,data){
  return request({
    url:`/roadProducts/pbcDocData/filling/${businessId}/${docCode}`,
    method:'post',
    data
  })
}

//查询公司下的部门
export function findDepart(parentId){
  return request({
    url:`/system/dept/list?parentId=${parentId}`,
    method:'get'
  })
}
