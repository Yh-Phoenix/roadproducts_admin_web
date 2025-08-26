// 清障救援管理-月报
import request from '@/utils/request'

//清障分析-清障救援基本情况、清障救援服务质效情况、各公司清障救援情况排名
export function statAnalysis(data = {}) {
  return request({
    url: `/statistics/qz/statAnalysis`,
    method: 'post',
    data
  })
}

//清障分析-趋势分析
export function trendAnalysis(data = {}) {
  return request({
    url: `/statistics/qz/trendAnalysis`,
    method: 'post',
    data
  })
}



//清障救援-故障服务情况分项表、事故处置情况分项表
export function monthTotalStatByType(data = {}) {
  return request({
    url: `/statistics/qz/monthTotalStatByType`,
    method: 'post',
    data
  })
}


//清障救援-清障救援明细-清障救援数量金额统计
export function monthQuantityAndAmountStat(data) {
  return request({
    url: `/statistics/qz/monthQuantityAndAmountStat`,
    method: 'post',
    data
  })
}

//清障救援-清障救援明细-清障救援效率统计
export function monthEfficiencyStat(data) {
  return request({
    url: `/statistics/qz/monthEfficiencyStat`,
    method: 'post',
    data
  })
}


//清障救援-月报统计
export function monthTotalStat(data) {
  return request({
    url: `/statistics/qz/monthTotalStat`,
    method: 'post',
    data
  })
}

//清障救援-月报列表
export function monthTotalList(data) {
  return request({
    url: `/statistics/qz/monthTotalList`,
    method: 'post',
    data
  })
}






//清障救援-清障救援统计-日期统计
export function dateStat(data) {
  return request({
    url: `/statistics/qz/dateStat`,
    method: 'post',
    data
  })
}

//清障救援-清障救援统计-日期统计-导出
export function dateStatExport(data) {
  return request({
    url: `/statistics/qz/dateStatExport`,
    method: 'post',
    data
  })
}



//清障救援-清障救援统计-数量金额统计
export function quantityAndAmountStat(data) {
  return request({
    url: `/statistics/qz/quantityAndAmountStat`,
    method: 'post',
    data
  })
}


//清障救援-清障救援统计-效率统计
export function efficiencyStat(data) {
  return request({
    url: `/statistics/qz/efficiencyStat`,
    method: 'post',
    data
  })
}

//清障救援-清障救援统计-清障救援列表
export function dateStatList(data) {
  return request({
    url: `/statistics/qz/dateStatList`,
    method: 'post',
    data
  })
}

//清障救援-清障救援统计-清障救援列表-导出
export function dateStatListExport(data) {
  return request({
    url: `/statistics/qz/dateStatListExport`,
    method: 'post',
    data
  })
}


// 清障分析-基本情况明细
export function basicInfoAnalysis(data) {
  return request({
    url: `/statistics/qz/basicInfoAnalysis`,
    method: 'post',
    data
  })
}

// 清障分析-服务质效情况详情
export function efficiencyInfo(data) {
  return request({
    url: `/statistics/qz/efficiencyInfo`,
    method: 'post',
    data
  })
}

// 清障分析- 质效服务详情平均作业时长
export function efficiencyAverTime(data){
  return request({
        url: `/statistics/qz/qzAvgZyRank`,
        method: 'post',
        data
  })
}


// 清障分析- 质效服务详情10分钟出发率
export function efficiencyStart(data){
  return request({
        url: `/statistics/qz/qzCfRateRank`,
        method: 'post',
        data
  })
}


// 清障分析- 质效服务详情40分钟到达率
export function efficiencyArrive(data){
  return request({
        url: `/statistics/qz/qzDdRateRank`,
        method: 'post',
        data
  })
}