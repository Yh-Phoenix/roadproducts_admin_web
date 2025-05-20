import request from '@/utils/request'

// 分公司汇总统计表
export function companySummaryStat(data) {
  return request({
    url: '/statistics/businessIncome/companySummaryStat',
    method: 'post',
    data:data
  })
}
// 月度统计表
export function monthStat(data) {
    return request({
      url: '/statistics/businessIncome/monthStat',
      method: 'post',
      data:data
    })
  }
  // 业务统计收入查询公司类别
export function listCompanyMonthAttach(data) {
    return request({
      url: '/statistics/businessIncome/listCompanyMonthAttach',
      method: 'post',
      data:data
    })
  }
// 列出业务收入
export function businessIncomeList(data){
  return request({
      url: '/statistics/businessIncome/businessIncome/list',
      method: 'post',
      data:data
    })
}
// 保存业务收入
export function saveIncome(data){
  return request({
    url: '/statistics/businessIncome/saveBusinessIncome',
      method: 'post',
      data:data
  })
}

// 提交公司业务收入
export function submitIncome(data){
    return request({
    url: '/statistics/businessIncome/submitStatus',
      method: 'post',
      data:data
  })
}
