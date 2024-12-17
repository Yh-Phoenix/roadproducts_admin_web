// 路网巡查管理-异常数据列表
import request from '@/utils/request'
// 路网巡查-异常数据列表
export function abnormalDataList(data) {
    return request({
        url: '/statistics/xc/abnormalDataList',
        method: 'post',
        data: data
    })
}