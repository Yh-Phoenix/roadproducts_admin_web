// 涉路施工管理-统计
import request from '@/utils/request'
// 路网巡查-月报
export function monthTotalStat(data) {
    return request({
      url: '/statistics/sl/monthTotalStat',
      method: 'post',
      data: data
    })
  }
  // 路网巡查-月报-导出
export function monthTotalStatExport(data) {
    return request({
      url: '/statistics/sl/monthTotalStatExport',
      method: 'post',
      data: data
    })
  } 