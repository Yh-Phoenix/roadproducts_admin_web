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
//   列出各公司附件
export function listCompanyMonthAttach(data) {
    return request({
      url: '/statistics/businessIncome/listCompanyMonthAttach',
      method: 'post',
      data:data
    })
  }