import request from '@/utils/request'
// 获取车辆信息
export function reqRoadProductsList(data) {
  return request({
    url: `/roadProducts/tVehicleInfo/list`,
    method: 'post',
    data: data
  })


}

// 工单回退接口 
export function workOrderFallback(data) {
  return request({
    url: `/roadProducts/workOrderReturn/workOrderReturn`,
    method: 'patch',
    data: data
  })
}

// 附件查询列表
export function attachList(data) {
  return request({
    url: `/roadProducts/attach/list`,
    method: 'POST',
    params: data,
    data:{}
  })
}




// 获取所有部门的人员和车辆 不需要过滤  不同公司的账号也可以获取(联级数据)
export function noFilterPersonnelVehicles(id, data) {
  return request({
    url: `/system/dept/getDeptDetails/${id}`,
    method: 'get',
    params: data
  })
}

// 查询事故路段列表
export function deptManagementRoadList(data) {
  return request({
    url: '/roadProducts/dept/roadList',
    method: 'post',
    data: data
  })
}


// 获取部门列表 不需要过滤  不同公司的账号也可以获取(联级数据)
export function noFilterDepartmentList(ancestors, data) {
  return request({
    url: `/system/dept/getAllOrgTree?ancestors=${ancestors}&typeStr=${data && data.typeStr ? data.typeStr : ''}`,
    method: 'get',
  })
}



// 多文件下载
export function downloadZip(data) {
  return request({
    url: `/roadProducts/attach/downloadZip?zipName=${data.zipName}`,
    method: 'post',
    data: data.ids
  })
}


// 获取岗位列表
export function getPostList() {
  return request({
    url: `/system/post/list`,
    method: 'get',
  })
}

// 获取部门树
export function getDepartmentTree({ ancestors = '', typeStr = '' }) {
  return request({
    url: `/system/dept/getOrgTree?ancestors=${ancestors}&typeStr=${typeStr}`,
    method: 'get',
  })
}


// 获取部门信息
export function getDepartmentList(ancestors) {
  // 传公司id
  return request({
    url: `/system/user/deptTree?ancestors=${ancestors}`,
    method: 'get',
  })
}

// 获取部门信息
export function getDepartmentList2(data) {
  // 传公司id
  return request({
    url: `/system/user/deptTree`,
    method: 'get',
    params: data
  })
}



// 获取公司列表
export function getSystemDeptList(data) {
  return request({
    url: `/system/dept/list?parentId=${data.parentId ? data.parentId : ''}&status=${data.status ? data.status : ''}`,
    // url: `/system/dept/listDept?parentId=${data.parentId}&status=${data.status}`,
    method: 'get',
    data: data
  })
}
// 获取公司列表
export function getSystemDeptLists(data) {
  return request({
    // url: `/system/dept/list?parentId=${data.parentId}&status=${data.status}`,
    // url: `/system/dept/listDept?parentId=${data.parentId}&status=${data.status}&ancestors=${data.ancestors}&type=${data.type}`,
    url: `/system/dept/listDept?parentId=${data.parentId}&status=${data.status}&ancestors=${data.ancestors}`,
    method: 'get',
    data: data
  })
}
// 获取公司列表
export function getSystemDeptListsByAncest(data) {
  return request({
    // url: `/system/dept/list?parentId=${data.parentId}&status=${data.status}`,
    // url: `/system/dept/listDept?parentId=${data.parentId}&status=${data.status}&ancestors=${data.ancestors}&type=${data.type}`,
    url: `/system/dept/listDept?status=${data.status}&ancestors=${data.ancestors}`,
    method: 'get',
    data: data
  })
}
// 获取公司列表
export function getDeptList({ parentId = '', status = '', ancestors = '', typeStr = '', optFullPath = '', type = '' }) {
  return request({
    url: `/system/dept/list?parentId=${parentId}&type=${type}&typeStr=${typeStr}&status=${status}&ancestors=${ancestors}&optFullPath=${optFullPath}`,
    // url: `/system/dept/listCompany`,
    method: 'get',
  })
}
// 查询公司，默认获取当前用户公司
export function getDeptListByUser(data) {
  return request({
    // url: `/system/dept/list?parentId=${data.parentId}&status=${data.status}`,
    url: `/system/dept/listCompany`,
    method: 'get',
    params: data
  })
}
// 获取公司列表(自己的那个数据)
export function getDeptListByOurSelf(data) {
  return request({
    // url: `/system/dept/list?parentId=${data.parentId}&status=${data.status}`,
    url: `/system/dept/listDept`,
    method: 'get',
    params: data
  })
}
// 获取人员列表(根据角色roleKey或者公司deptId)
export function getUserList(data) {
  return request({
    url: `/system/user/list`,

    // url: `/system/user/list?pageNum=${data.pageNum}&pageSize=500&roleKeyStr=${data.roleKeyStr ? data.roleKeyStr : ''}&roleKey=${data.roleKey ? data.roleKey : ''}&deptId=${data.deptId ? data.deptId : ''}&isFilter=${data.isFilter ? data.isFilter : ''}`,
    method: 'get',
    params: data
  })
}
// 获取字典表数据(根据字典)
export function getDictList(data) {
  return request({
    url: `/system/dict/data/list?pageNum=1&pageSize=40&dictType=${data.dictType ? data.dictType : ''}`,
    method: 'get'
  })
}
// 文件下载
export function downloadFile(id) {
  return request({
    url: `/roadProducts/attach/download/count/${id}`,
    method: 'get',
    responseType: 'blob'
  })
}
// 文件预览
export function viewFile(id, type) {
  console.log(type)
  return request({
    url: `/onlyOffice/edit/${id}?mode=${type ? type : 'edit'}`,
    method: 'get',
  })
}
// 年度报表
export function reqCompanyReport(data) {
  return request({
    url: `/roadProducts/businessReport/companyReport`,
    method: 'post',
    data: data
  })
}
// 总年度报表
export function reqAnnualTotal(data) {
  return request({
    url: `/roadProducts/businessReport/annualTotal`,
    method: 'post',
    data: data
  })
}
// 查询车辆信息表列表
export function gettVehicleInfo(data) {
  return request({
    url: `/roadProducts/tVehicleInfo/list`,
    method: 'post',
    data: data
  })
}
// 查询事故路段列表
export function getMainRoadInfoList(data) {
  return request({
    url: '/roadProducts/mainRoadInfo/list',
    method: 'post',
    data: data
  })
}
// 文件预览上传
export function uploadFile(data) {
  return request({
    url: `/roadProducts/attach/upload`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
// 系统消息
export function reqMessageNoticeList(data) {
  return request({
    url: `/roadProducts/messageNotice/list`,
    method: 'post',
    data,
  })
}

// 新增消息
export function addMessageNotice(data) {
  return request({
    url: `/roadProducts/messageNotice`,
    method: 'post',
    data,
  })
}

// 修改消息
export function editMessageNotice(data) {
  return request({
    url: `/roadProducts/messageNotice`,
    method: 'put',
    data,
  })
}

// 消息详情
export function messageNoticeInfo(id) {
  return request({
    url: `/roadProducts/messageNotice/${id}`,
    method: 'get',
  })
}

// 修改消息状态（消息已读）
export function setMessageNoticeState(id) {
  return request({
    url: `/roadProducts/messageNotice/read/${id}`,
    method: 'get',
  })
}
// 消息全部已读
export function setMessageAllRead() {
  return request({
    url: `/roadProducts/messageNotice/allRead`,
    method: 'get',
  })
}

// 删除消息状态
export function deleteMessageNotice(id) {
  return request({
    url: `/roadProducts/messageNotice/${id}`,
    method: 'DELETE',
  })
}

// 获取消息条数
export function getMessageNoticeNum(data = '') {
  return request({
    url: `/roadProducts/messageNotice/getUnreadNumber`,
    method: 'get',
    params: data
  })
}


// 获取机构树
export function getorgTree(data) {
  return request({
    url: `/system/dept/getDeptTree`,
    method: 'get',
    params: data
  })
}