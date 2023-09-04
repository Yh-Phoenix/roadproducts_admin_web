import request from '@/utils/request'

// 获取日志列表
export function getJournalStatistics(data) {
  return request({
    url: '/roadProducts/workOrderReturn/stat',
    method: 'post',
    data:data
  })
}