import request from '@/utils/request'
// 统计处理时间
export function getDataList({ year = '2023' }) {
    return request({
        url: '/roadProducts/tReportClaimInfo/statProcessTime',
        method: 'post',
        data: {
            year: year
        },

    })
}

// 赔补偿分析页办结率、路产赔补偿金额表格接口
export function getComplateRateTable(data) {
    return request({
        url: '/roadProducts/tReportClaimInfo/PBCCondition',
        method: 'post',
        data:data
    })
}


// 公司路产赔偿情况统计公司名称折线图
export function getcompanyLine(data) {
    return request({
        url: '/roadProducts/tReportClaimInfo/zdCompensationStatistics',
        method: 'post',
        data:data
    })
}

// 路产赔补偿事故类型情况
export function getAccidentPosition(data) {
    return request({
        url: '/roadProducts/tReportClaimInfo/accidentTypePopup',
        method: 'post',
        data:data
    })
}