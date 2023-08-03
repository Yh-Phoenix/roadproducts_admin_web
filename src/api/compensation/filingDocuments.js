// 案卷文档

import request from '@/utils/request'

// 保存文档
export function saveDocument(businessId,data){
  return request({
    url:`/roadProducts/tReportClaimInfo/saveDocument/${businessId}`,
    method:"post",
    data
  })
}

// 生成案卷文档
export function createDocument(businessId){
  return request({
    url:`/roadProducts/tReportClaimInfo/generateDocument/${businessId}`,
    method:'get'
  })
}

// 根据业务编号获取案卷文档信息
export function getDocument(businessId){
  return request({
    url:`/roadProducts/tReportClaimInfo/documentDetails/${businessId}`,
    method:'get'
  })

}


