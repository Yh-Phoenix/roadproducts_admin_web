import request from '@/utils/request'
// 路产类型列表
export function reqRoadTypeTreeList(data) {
  return request({
    url: `/roadProducts/roadType/roadTypeTree`,
    method: 'post',
    data: data
  })
}


// 主线路段列表(2024.04.25)
export function mainRoadInfoQuery(data) {
  return request({
    url: `/roadProducts/mainRoadInfo/query`,
    method: 'post',
    data: data
  })
}

// 主线路列表（按公司和部门过滤）
export function mainRoadList(data){
    return request({
    url: `/roadProducts/mainRoadInfo/list`,
    method: 'post',
    data: data
  })
}



// 编辑部门管辖路段
export function updateDeptRoad(data) {
  return request({
    url: `/roadProducts/mainRoadInfo/updateDeptRoad`,
    method: 'post',
    data: data
  })
}

export function getDeptRoadInfoByDeptId(deptId) {
  return request({
    url: `/roadProducts/dept/getDeptRoadInfoByDeptId/${deptId}`,
    method: 'get',
  })
}



// 保存部门道路信息
export function saveDeptRoadInfo(data) {
  return request({
    url: `/roadProducts/dept/saveDeptRoadInfo`,
    method: 'post',
    data: data
  })
}


// 新增部门管辖路线信息
export function addDeptRoad(data){
  return request({
    url: `/roadProducts/dept/addDeptRoad`,
    method: 'post',
    data: data
  })
}
// 编辑部门管辖路线信息
export function editDeptRoad(data){
  return request({
    url: `/roadProducts/dept/editDeptRoad`,
    method: 'post',
    data: data
  })
}





// 获取查询路线列表
export function getRoadLineOrgList(data) {
  return request({
    url: `/roadProducts/mainRoadInfo/list`,
    method: 'post',
    data: data
  })
}

// 查询非主线路段
export function getUnMainLinkInfo(data) {
  return request({
    url: `/roadProducts/unMainLinkInfo/list`,
    method: 'post',
    data: data
  })
}


// 路产类型列表-新增节点
export function reqRoadTypeTreeAdd(data) {
  return request({
    url: `/roadProducts/roadType/add`,
    method: 'post',
    data: data
  })
}
// 路产类型列表-新增节点
export function reqRoadTypeTreeEdit(data) {
  return request({
    url: `/roadProducts/roadType/edit`,
    method: 'post',
    data: data
  })
}
// 路产类型列表-删除节点
export function reqRoadTypeTreeDel(data) {
  return request({
    url: `/roadProducts/roadType/remove/`+data,
    method: 'post',
  })
}
// 路产类型列表-节点详情
export function reqRoadTypeTreeInfo(id) {
  return request({
    url: `/roadProducts/roadType/info/`+id,
    method: 'get',
  })
}
// 台账列表列表
export function reqRoadTypeList(data) {
  return request({
    url: `/roadProducts/mainRoadInfo/list`,
    method: 'post',
    data:data
  })
}

// 台账主线和非主线列表
export function reqlistRoadInfoByType(data) {
  // console.log(data);
  return request({
    url: `/roadProducts/mainRoadInfo/listRoadInfoByType`,
    method: 'post',
    data:data
  })
}

// 台账-主线线路新增
export function reqMainRoadInfoAdd(data,url,mod) {
  return request({
    url: `/roadProducts/mainRoadInfo/`+url,
    method: mod,
    data:data
  })
}
// 台账-主线线路详情
export function reqMainRoadInfoInfo(id) {
  return request({
    url: `/roadProducts/mainRoadInfo/info/`+id,
    method: 'get',
  })
}
// 台账-主线线路删除
export function reqMainRoadInfoDel(data) {
  return request({
    url: `/roadProducts/mainRoadInfo/remove/`+data,
    method: 'post',
  })
}
// 台账-非主线线路列表
export function reqUnMainLinkInfoList(data) {
  return request({
    url: `/roadProducts/mainRoadInfo/list`,
    method: 'post',
    data:data
  })
}
// 台账-非主线线路添加
export function reqUnMainLinkInfoAdd(data,url,mod) {
  return request({
    url: `/roadProducts/unMainLinkInfo/`+url,
    method: mod,
    data:data
  })
}
// 台账-非主线线路详情
export function reqUnMainLinkInfoInfo(id) {
  return request({
    url: `/roadProducts/unMainLinkInfo/info/`+id,
    method: 'get',
   })
}
// 台账-非主线线路删除
export function reqUnMainRoadInfoDel(data) {
  return request({
    url: `/roadProducts/unMainLinkInfo/remove/`+data,
    method: 'post',
  })
}
// 台账-隧道列表
export function reqRoadTunnelList(data) {
  return request({
    url: `/roadProducts/roadTunnel/list`,
    method: 'post',
    data:data
  })
}
// 台账-隧道列表-添加  
export function reqRoadTunnelAdd(data,url,mod) {
  return request({
    url: `/roadProducts/roadTunnel/`+url,
    method: mod,
    data:data
  })
}
// 台账-栽倒方向 
export function reqMainLineRampList(data) {
  return request({
    url: `/roadProducts/mainLineRamp/rampDirList`,
    method: 'post',
    data:data
  })
}
// 台账-隧道详情
export function reqRoadTunnelInfo(id) {
  return request({
    url: `/roadProducts/roadTunnel/info/`+id,
    method: 'get',
  })
}
// 台账-隧道-删除
export function reqRoadTunnelDel(id) {
  return request({
    url: `/roadProducts/roadTunnel/remove/`+id,
    method: 'post',
  })
}
// 台账-桥梁列表
export function reqRoadBridgeInfoList(data) {
  return request({
    url: `/roadProducts/roadBridgeInfo/list`,
    method: 'post',
    data:data
  })
}
// 台账-桥梁列表-删除
export function reqRoadBridgeInfoDel(data) {  
  return request({
    url: `/roadProducts/roadBridgeInfo/remove/`+data,
    method: 'post',
  })
}
// 台账-桥梁-新增
export function reqRoadBridgeInfoAdd(data,url,mod) {
  return request({
    url: `/roadProducts/roadBridgeInfo/`+url,
    method: mod,
    data:data
  })
}
// 台账-桥梁-详情
export function reqRoadBridgeInfoInfo(data) {
  return request({
    url: `/roadProducts/roadBridgeInfo/info/`+data,
    method: 'get',
  })
}
// 台账-涵洞-互通列表
export function reqMainLineRampDownList(data) {
  return request({
    url: `/roadProducts/mainLineRamp/downList`,
    method: 'post',
    data:data
  })
}
// 台账-涵洞列表
export function reqRoadCulvertInfoList(data) {
  return request({
    url: `/roadProducts/RoadCulvertInfo/list`,
    method: 'post',
    data:data
  })
}
// 台账-涵洞列表-删除
export function reqRoadCulvertInfoDel(data) {
  return request({
    url: `/roadProducts/RoadCulvertInfo/remove/`+data,
    method: 'post',
  })
}
// 台账-涵洞列表-添加
export function reqRoadCulvertInfoAdd(data,url,mod) {
  return request({
    url: `/roadProducts/RoadCulvertInfo/`+url,
    method: mod,
    data:data
  })
}
// 台账-涵洞列表-详情
export function reqRoadCulvertInfoInfo(data) {
  return request({
    url: `/roadProducts/RoadCulvertInfo/info/`+data,
    method: 'get',
  })
}
// 台账-涵洞列表-详情
export function reqRoadOtherInfoList(data) {
  return request({
    url: `/roadProducts/roadOtherInfo/list`,
    method: 'post',
    data:data
  })
}
// 台账-涵洞列表-详情
export function reqRoadOtherInfoDel(data) {
  return request({
    url: `/roadProducts/roadOtherInfo/remove/`+data,
    method: 'post',
  })
}
// 台账-其他列表-添加
export function reqRoadOtherInfoAdd(data,url,mod) {
  return request({
    url: `/roadProducts/roadOtherInfo/`+url,
    method: mod,
    data:data
  })
}
// 台账-其他列表-详情
export function reqRoadOtherInfoInfo(data) {
  return request({
    url: `/roadProducts/roadOtherInfo/info/`+data,
    method: 'get',
  })
}
// 台账-附属设施列表
export function reqRoadAccessoryInfoList(data) {
  return request({
    url: `/roadProducts/roadAccessoryInfo/list`,
    method: 'post',
    data:data
  })
}
// 台账-附属设施列表-删除
export function reqRoadAccessoryInfoDel(data) {
  return request({
    url: `/roadProducts/roadAccessoryInfo/remove/`+data,
    method: 'post',
  })
}
// 台账-附属设施列表-详情
export function reqRoadAccessoryInfoInfo(data) {
  return request({
    url: `/roadProducts/roadAccessoryInfo/info/`+data,
    method: 'get',
  })
}
// 台账-附属设施列表-添加
export function reqRoadAccessoryInfoAdd(data,url,mod) { 
  return request({
    url: `/roadProducts/roadAccessoryInfo/`+url,
    method: mod,
    data:data
  })
}
// 台账-日志列表
export function reqRoadProductsOperLogList(data) { 
  return request({
    url: `/roadProducts/roadProductsOperLog/list`,
    method: 'post',
    data:data
  })
}
// 台账-陆域设施列表  
export function reqRoadAreaFacilitiesList(data) { 
  return request({
    url: `/roadProducts/roadAreaFacilities/list`,
    method: 'post',
    data:data
  })
}
// 台账-陆域设施列表删除  
export function reqRoadAreaFacilitiesDel(data) {
  return request({
    url: `/roadProducts/roadAreaFacilities/remove/`+data,
    method: 'post',
  })
}
// // 台账-陆域设施编辑      
export function reqRoadAreaFacilitiesAdd(data,url,mod) { 
  return request({
    url: `/roadProducts/roadAreaFacilities/`+url,
    method: mod,
    data:data
  })
}
// // 台账-陆域设施详情  
export function reqRoadAreaFacilitiesInfo(data) { 
  return request({
    url: `/roadProducts/roadAreaFacilities/info/`+data,
    method: 'get',
  })
}
// // 台账-陆域设施删除图片 
export function reqRoadAreaFacilitiesRemove(data) { 
  return request({
    url: `/roadProducts/standardization/remove/`+data,
    method: 'post',
  })
}
// 台账-违法建筑物列表
export function illegalStructureList(data) { 
  return request({
    url: `/roadProducts/illegalStructure/list`,
    method: 'post',
    data
  })
}

// 台账-违法建筑物新增
export function illegalStructureAdd(data) { 
  return request({
    url: `/roadProducts/illegalStructure`,
    method: 'post',
    data
  })
}

// 台账-违法建筑物详情
export function illegalStructureDetail(id) { 
  return request({
    url: `/roadProducts/illegalStructure/${id}`,
    method: 'get',
  })
}


// 台账-违法建筑物删除
export function illegalStructureDelete(ids) { 
  return request({
    url: `/roadProducts/illegalStructure/${ids}`,
    method: 'post',
  })
}

// 台账-违法建筑物修改
export function illegalStructureChange(data) { 
  return request({
    url: `/roadProducts/illegalStructure/update`,
    method: 'post',
    data
  })
}

// 无人机列表
export function droneMachineList(data){
  return request({
     url: `/roadProducts/droneDevice/page`,
    method: 'post',
    data
  })
}

// 无人机详情
export function getDroneDetail(id){
  return request({
    url:`/roadProducts/droneDevice/info/${id}`,
    method:'get'
  })
}

// 根据设备序列号获取详情
export function getDetailByNum(serialNumber){
  return request({
    url:`/roadProducts/droneDevice/infoBySerialNumber/${serialNumber}`,
    method:'get'
  })
}


// 新增无人机
export function addDrone(data){
  return request({
     url: `/roadProducts/droneDevice/insert`,
    method: 'post',
    data
  })
}

// 修改无人机
export function changeDrone(data){
    return request({
     url: `/roadProducts/droneDevice/update`,
    method: 'post',
    data
  })
}


// 删除无人机
export function deleteDrone(ids){
      return request({
     url: `/roadProducts/droneDevice/delete/${ids}`,
    method: 'post',
  })
}


// 无人机统计列表
export function droneDataList(data){
  return request({
     url: `/roadProducts/businessReport/statDroneCount`,
    method: 'post',
    data
  })
}


// 违建统计列表
export function statIllegalStructureCount(data){
  return request({
     url: `/roadProducts/businessReport/statIllegalStructureCount`,
    method: 'post',
    data
  })
}

