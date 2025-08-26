import request from '@/utils/request'
// 路产类型列表
export function reqRoadTypeTreeList(data) {
  return request({
    url: `/roadProducts/roadType/roadTypeTree`,
    method: 'post',
    data: data
  })
}

// 部门详细信息
export function departmentDetails(companyId) {
  return request({
    url: `/system/dept/getInfoByCompanyId/${companyId}`,
    method: 'get'
  })
}

// <员工管理(人员信息 01-05 新换接口)
// 查询员工列表
export function geteMployeePage(data) {
  let { pageNum = 1, pageSize = 10 } = data
  delete data.pageNum
  delete data.pageSize
  return request({
    url: `/roadProducts/employee/page?pageSize=${pageSize}&pageNum=${pageNum}`,
    method: 'post',
    data: data
  })
}

// 查询员工列表
// export function geteMployeeList(data) {
//   return request({
//     url: `/roadProducts/employee/list`,
//     method: 'post',
//     data: data
//   })
// }

// 获取员工详细信息
export function geteMployeeInfo(data) {
  return request({
    url: `/roadProducts/employee/${data.id}`,
    method: 'get',
    params: data
  })
}

// 新增员工信息 新增和编辑用同一接口 需要传请求类型 Post：新增 Put：修改
export function addEmployee(data) {
  return request({
    url: `/roadProducts/employee`,
    method: 'post',
    data: data
  })
}

export function updateEmployee(data){
  return request({
        url: `/roadProducts/employee/update`,
    method: 'post',
    data: data
  })
}

// 编辑员工信息
// export function editEmployee(data) {
//   return request({
//     url: `/roadProducts/employee`,
//     method: 'PUT',
//     data: data
//   })
// }

// 删除员工信息
export function delEmployee(ids) {
  return request({
    url: `/roadProducts/employee/${ids}`,
    method: 'post',
  })
}


// 员工管理>

// 路线名称列表
export function reqMainRoadInfoList(data) {
  return request({
    url: `/roadProducts/mainRoadInfo/getRoadList`,
    method: 'post',
    data: data
  })
}
// 车辆信息列表
export function reqTVehicleInfoList(data) {
  return request({
    url: `/roadProducts/tVehicleInfo/list`,
    method: 'post',
    data: data
  })
}
// 车辆信息列表-详情
export function reqTVehicleInfoInfo(data) {
  return request({
    url: `/roadProducts/tVehicleInfo/info/` + data,
    method: 'get',
  })
}
// 车辆信息列表-添加
export function reqTVehicleInfoAdd(data, url, mod) {
  return request({
    url: `/roadProducts/tVehicleInfo/` + url,
    method: mod,
    data: data
  })
}
// 车辆信息列表-删除
export function reqTVehicleInfoDel(data) {
  return request({
    url: `/roadProducts/tVehicleInfo/remove/` + data,
    method: 'post',
  })
}
// 查询用户列表添加
export function listUserAdd(data, mod) {
  return request({
    url: '/system/user',
    method: mod,
    data: data
  })
}
// 查询用户列表详情
export function listUserInfo(data = '') {
  return request({
    url: '/system/user/' + data,
    method: 'get',
  })
}
// 删除
export function reqUserDel(data) {
  return request({
    url: `/system/user/` + data,
    method: 'post',
  })
}
// 运营公司统计
export function reqCompanyOperationsCount(data) {
  return request({
    url: `/orgManager/count/companyOperationsCount`,
    method: 'post',
    data: data
  })
}
// 路产情况统计
export function reqRoadSituationCount(data) {
  return request({
    url: `/orgManager/count/roadSituationCount`,
    method: 'post',
    data: data
  })
}
// 条件获取所有类型路段信息
export function getRoadList(data) {
  console.log(data)
  return request({
    url: `/roadProducts/mainRoadInfo/getRoadList`,
    method: 'post',
    data: data
  })
}
// 运营公司编辑保存
export function getUpdList(data) {
  return request({
    url: `/orgManager/count/updList`,
    method: 'post',
    data: data
  })
}
// 路产概况-路网保障机构情况
export function reqAllRoadInfo(data) {
  // let companyType = data ? data.companyType : ''
  return request({
    url: `/orgManager/count/getAllRoadInfo`,
    method: 'get',
    params: data
  })
}
// 路产概况-路产概况
export function reqAllRoadSourceInfos(data) {
  let companyType = data ? data.companyType : ''
  return request({
    url: `/orgManager/count/getAllRoadSourceInfos?companyType=${companyType}`,
    method: 'get',
    // data:data
  })
}
// 路产概况-车辆概况
export function reqVehicleTotalInfos(data = {}) {
  return request({
    url: `/orgManager/count/getVehicleTotalInfos`,
    // method: 'get',
    method: 'post',
    data: data
  })
}
// 过滤次数名称
export function reqPatrolTimesNameList(data) {
  return request({
    url: `/roadProducts/tReportRoadInfo/getPatrolTimesNameList`,
    method: 'get',
    params: data
  })
}


// 获取情况概览-公司部门信息
export function getStatDept(data) {
  return request({
    url: `/orgManager/count/statDept`,
    method: 'post',
    data: data
  })
}

// 修改公司部门信息
export function updateDept(data) {
  return request({
    url: `/orgManager/count/updateDept`,
    method: 'post',
    data: data
  })
}


// 获取情况概览-人员概况
export function getStatPerson(data) {
  let companyType = data ? data.companyType : ''
  return request({
    url: `/orgManager/count/statPerson?companyType=${companyType}`,
    method: 'get',
    data: data
  })
}

// 组织机构管理-机构管理-机构信息统计
export function statCompanyInfo(data) {
  return request({
    url: `/orgManager/count/statCompanyInfo`,
    method: 'post',
    data: data
  })
}

