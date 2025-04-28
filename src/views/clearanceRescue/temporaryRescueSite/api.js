// 清障救援管理
import request from '@/utils/request'
import { re } from 'mathjs'


//获取假期列表
export function listHoliday(data = {}) {
    return request({
        url: `/roadProducts/rescuePointHoliday/listHoliday`,
        method: 'POST',
        data
    })
}

//获取公司假期提交列表
export function listCompanyHoliday(data) {
    return request({
        url: `/roadProducts/rescuePointHoliday/listDeptSubmitRecords`,
        method: 'post',
        data
    })
}

//提交公司假期救援点
export function submitCompanyHoliday(data = {}) {
    return request({
        url: `/roadProducts/rescuePointHoliday/submit`,
        method: 'POST',
        data
    })
}

//获取清障救援点假期列表
export function listRescuePointHoliday(bodyData = {}) {
    let data = {
        ...bodyData,
        // 先把body页码数转成路径参数
        // pageNum: undefined,
        // pageSize: undefined,
    }
    // let pageNum = bodyData && bodyData.pageNum ? bodyData.pageNum : undefined
    // let pageSize = bodyData && bodyData.pageSize ? bodyData.pageSize : undefined
    return request({
        url: `/roadProducts/rescuePointHoliday/listRescuePointHoliday`,
        method: 'POST',
        data
    })
}

//新增清障救援点假期
export function inertRescuePointHoliday(data = {}) {
    return request({
        url: `/roadProducts/rescuePointHoliday/inertRescuePointHoliday`,
        method: 'POST',
        data
    })
}

//修改清障救援点假期
export function updateRescuePointHoliday(data = {}) {
    return request({
        url: `/roadProducts/rescuePointHoliday/updateRescuePointHoliday`,
        method: 'PUT',
        data
    })
}

//删除清障救援点假期
export function deleteRescuePointHoliday(id) {
    return request({
        url: `/roadProducts/rescuePointHoliday/deleteRescuePointHoliday/${id}`,
        method: 'DELETE',
    })
}

// 回退清障救援点假期
export function returnRescuePointHoliday(data = {}) {
    return request({
        url: `/roadProducts/rescuePointHoliday/return`,
        method: 'POST',
        data
    })
}

// 获取节假日名称
export function getHolidayName(id){
    return request({
        url:`/roadProducts/rescuePointHoliday/holiday/${id}`,
        method:'get'
    })
}


