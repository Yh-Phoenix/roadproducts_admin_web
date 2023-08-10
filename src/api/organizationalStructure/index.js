// 组织机构
import request from '@/utils/request'

// 组织机构 统计分析
export function getStatisticalData(data) {
    return request({
      url: `/orgManager/count/statistic`,
      method: 'POST',
      data
    })
  }