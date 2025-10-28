// 考核页面
import request from '@/utils/request'
// 考核列表
export function assessmentList(data) {
  return request({
    url: '/statistics/assessment/list',
    method: 'post',
    data: data
  })
}

// 静态考核数据列表
export function staticAssessmentList(data){
  return request({
    url: '/statistics/assessment/stat',
    method: 'post',
    data: data
  })
}