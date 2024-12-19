// 考核页面
import request from '@/utils/request'
// 考核列表
export function assessmentList(data) {
  return request({
    url: '/statistics/assessment/listCompany',
    method: 'post',
    data: data
  })
}