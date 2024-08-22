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


// 路网巡查月报统计：常规巡查分项表、机动巡查分项表、专项巡查分项表、调度巡查分项表
export function monthStatByType(data) {
  return request({
    url: '/statistics/xc/monthTotalStatByType',
    method: 'post',
    data: data
  })
}


// 巡查异常情况统计表
export function TotalAbnormalList(data) {
  return request({
    url: '/statistics/xc/monthTotalAbnormalList',
    method: 'post',
    data: data
  })
}


// 异常情况趋势图
export function monthAbnormalTrendStat(data) {
  return request({
    url: '/statistics/xc/monthAbnormalTrendStat',
    method: 'post',
    data: data
  })
}

