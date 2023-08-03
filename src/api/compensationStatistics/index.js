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