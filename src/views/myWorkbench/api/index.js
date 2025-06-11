import request from '@/utils/request'
// 获取调度任务列表
export function getOrderList(data) {
    return request({
        url: `/roadProducts/order/list`,
        method: 'post',
        data: data
    })
}

// 撤回调度任务
export function orderCancel(data) {
    return request({
        url: `/roadProducts/order/cancel`,
        method: 'post',
        data: data
    })
}


// 调度任务详情
export function getOrderDatails(orderId) {
    return request({
        url: `/roadProducts/order/${orderId}`,
        method: 'get',
    })
}

// 获取值班人员列表
export function listDutyUser(data) {
    return request({
        url: `/roadProducts/dept/listDutyUser`,
        method: 'POST',
        data: data
    })
}

// 提交是否有可用资源-清障
export function availableResource(data) {
    return request({
        // url: `/roadProducts/clearanceRescue/availableResource`,
        url: `/roadProducts/clearanceRescue`,
        method: 'POST',
        data: data
    })
}

// 转派调度任务
export function transferOrder(data) {
    return request({
        url: `/roadProducts/order/transfer`,
        method: 'POST',
        data: data
    })
}

// 修改调度任务
export function editOrder(data) {
    return request({
        url: `/roadProducts/order/update`,
        method: 'post',
        data: data
    })
}

// 根据parentId 去查订单详情
export function getByParentId(parentId) {
    return request({
        url: `/roadProducts/order/getByParentId/${parentId}`,
        method: 'get',
    })
}

// 根据parentId 去查订单详情
export function listParentOrder(data) {
    return request({
        url: `/roadProducts/order/listParentOrder`,
        method: 'POST',
        data: data
    })
}


// 取消调度任务
export function removeOrder(data) {
    return request({
        url: `/roadProducts/order/${data.orderId}`,
        method: 'post',
    })
}

// 新增调度任务
export function addOrder(data){
    return request({
        url:'/roadProducts/order/addClearanceOrder',
        method:'post',
        data
    })
}





