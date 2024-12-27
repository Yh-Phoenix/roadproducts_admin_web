import request from '@/utils/request'
// 路产类型列表
export function upload(data) {
  return request({
    url: `/roadProducts/standardization/upload`,
    method: 'post',
    headers: {
        'Content-Type': 'multipart/form-data'
      },
    data: data
  })
}
// 删除附件
export function attachRemove(ids) {
  return request({
    url: `/roadProducts/attach/remove/${ids}`,
    method: 'DELETE',
  })
}

