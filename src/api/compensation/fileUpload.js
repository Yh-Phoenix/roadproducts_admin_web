// 赔补偿管理-文书填报(2024.04.26 文书变为6个)
import request from '@/utils/request'
// 文档数据详情(文书详情)
export function docDetails({ businessId, docCode }) {
    return request({
        url: `/roadProducts/roadDoc/docDetails/${businessId}/${docCode}`,
        method: 'get',
    })
}

// 保存文档数据(文书在线编辑保存)
export function saveDoc(data, { businessId, docCode }) {
    return request({
        url: `/roadProducts/roadDoc/saveDoc/${businessId}/${docCode}`,
        method: 'post',
        data
    })
}

// 路赔-保存提交  路赔办结|路赔缴费|路赔验收
export function submitDoc(data) {
    return request({
        url: `roadProducts/tReportClaimInfo/submit`,
        method: 'post',
        data
    })
}

//更新缴费码状态
export function changePaymentCodeStatus(data, id) {
    return request({
        url: `/roadProducts/tReportClaimInfo/changePaymentCodeStatus/${id}`,
        method: 'post',
        data
    })
}

//推送缴费完成信息
export function pushPaymentCompleted(data) {
    return request({
        url: `/roadProducts/tReportClaimInfo/pushPaymentCompleted`,
        method: 'POST',
        data
    })
}



