import request from '@/utils/request'

// 查询部门列表(不带分页)
export function listDept(query) {
  return request({
    url: '/system/dept/list',
    method: 'get',
    params: query
  })
}

// 查询部门列表(带分页)
export function getDeptList(data) {
  return request({
    url: '/roadProducts/dept/deptList',
    method: 'post',
    data: data
  })
}

// 查询部门列表导出
export function deptListExport(data) {
  return request({
    url: '/roadProducts/dept/deptListExport',
    method: 'post',
    data: data
  })
}



// 查询部门列表（排除节点）
export function listDeptExcludeChild(deptId) {
  return request({
    url: '/system/dept/list/exclude/' + deptId,
    method: 'get'
  })
}

// 查询部门详细
export function getDept(deptId) {
  return request({
    url: '/system/dept/' + deptId,
    method: 'get'
  })
}

// 新增部门
export function addDept(data) {
  return request({
    url: '/system/dept',
    method: 'post',
    data: data
  })
}

// 修改部门
export function updateDept(data) {
  return request({
    url: '/system/dept/update',
    method: 'post',
    data: data
  })
}

// 删除部门
export function delDept(deptId) {
  return request({
    url: '/system/dept/' + deptId,
    method: 'post'
  })
}

//获取部门树
export function TreeDept(id){
  return request({
    url:`/system/user/deptTree?ancestors=${id}`,
    method:'get'
  })
}
// 获取本级及以下部门树
export function TreeSelfDept(id){
  return request({
    url:`/system/user/deptTree?deptIdAndBelow=${id||''}`,
    method:'get'
  })
}
