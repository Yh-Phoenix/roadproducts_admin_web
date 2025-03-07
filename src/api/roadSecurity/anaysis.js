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

// 巡查分析-巡查基本情况、巡查工单信息、巡查里程信息、发现问题明细、各公司巡查情况排名
export function statAnalysis(data){
  return request({
    url: '/statistics/xc/statAnalysis',
    method: 'post',
    data: data
  })
}

// 巡查分析-趋势分析
export function trendAnalysis(data){
  return request({
    url: `/statistics/xc/trendAnalysis`,
    method: 'post',
    data: data
  })
}

// 巡查分析-基本情况明细
export function basicInfoAnalysis(data){
  return request({
    url: `/statistics/xc/basicInfoAnalysis`,
    method: 'post',
    data: data
  })
}


// 巡查分析-根据公司查询各部门
export function getXCratioData(data){
  return request({
    url: `/statistics/xc/patrolRateByCompany`,
    method: 'post',
    data: data
  })
}

// 巡查分析- 根据部门id查询各时间
export function getAllTime(data){
  return request({
    url: `/statistics/xc/patrolCountByDate`,
    method: 'post',
    data: data
  })
}