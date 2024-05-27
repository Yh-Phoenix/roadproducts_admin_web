// 路网巡查管理-统计
import request from '@/utils/request'
// 路网巡查-月报
export function monthTotalStat(data) {
  return request({
    url: '/statistics/xc/monthTotalStat',
    method: 'post',
    data: data
  })
}
// 路网巡查-月报-导出
export function monthTotalStatExport(data) {
  return request({
    url: '/statistics/xc/monthTotalStatExport',
    method: 'post',
    data: data
  })
}



// 路网巡查-月报统计
export function monthTotalList(data) {
  return request({
    url: '/statistics/xc/monthTotalList',
    method: 'post',
    data: data
  })
}

// 路网巡查-统计分析-头部
export function statTotal(data) {
  return request({
    url: '/statistics/xc/statTotal',
    method: 'post',
    data: data
  })
} 

// 路网巡查-统计分析-巡查详情
export function statList(data) {
  return request({
    url: '/statistics/xc/statList',
    method: 'post',
    data: data
  })
} 
