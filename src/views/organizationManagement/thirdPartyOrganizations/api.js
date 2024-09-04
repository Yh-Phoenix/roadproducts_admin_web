
import request from '@/utils/request'
// 查询社会机构列表
export function socialList(data) {
    return request({
        url: '/roadProducts/social-org/list',
        method: 'post',
        data: data
    })
}
// 统计状态
export function statStatus(data) {
    return request({
        url: '/roadProducts/social-org/statStatus',
        method: 'post',
        data: data
    })
}
// 更新机构状态
export function updateStatus(ids) {
    return request({
        url: `/roadProducts/social-org/updateStatus/${ids}`,
        method: 'PUT',
    })
}

// 删除机构
export function delSocialOrg(ids) {
    return request({
        url: `/roadProducts/social-org/${ids}`,
        method: 'DELETE',
    })
}

// 新增、修改第三方机构  method:post-新增 put-修改
export function updateSocialOrg(data,method) {
    return request({
        url: `/roadProducts/social-org`,
        method,
        data
    })
}

export function socialOrgDetails(id) {
    return request({
        url: `/roadProducts/social-org/${id}`,
        method:'GET',
    })
}

