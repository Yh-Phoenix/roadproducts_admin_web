import request from '@/utils/request'

// 业务待办
export function businessToDo(data) {
    return request({
        url: '/roadProducts/toDo/businessToDo',
        method: 'POST',
        data: data
    })
}
