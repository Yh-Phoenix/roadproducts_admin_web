// 文档管理
import request from '@/utils/request'
// 法律法规列表
export function getStandardizationList(data) {
  return request({
    url: '/roadProducts/attchManager/list',
    method: 'post',
    data: data
  })
}
// 删除
export function removeStandardization(data) {
  return request({
    url: `/roadProducts/attchManager/remove/${data}`,
    method: 'DELETE',
    data: data
  })
}
// 新增文档管理
export function addStandardization(data) {
  return request({
    url: '/roadProducts/attchManager/add',
    method: 'post',
    data: data
  })
}

// 新增文档管理
export function editStandardization(data) {
  return request({
    url: '/roadProducts/attchManager/edit',
    method: 'put',
    data: data
  })
}



// 下载文档
export function downLoadDocument(data) {
  return request({
    url: `/roadProducts/standardization/download/${data.id}`,
    // url: `roadProducts/pbcDocData/downloadDoc/${data.id}/219`,
    method: 'get',
  })
}