// 无人机
import request from '@/utils/request'
// 无人机列表查询
export function droneList(data) {
    return request({
      url: '/roadProducts/droneTask/page',
      method: 'post',
      data: data
    })
  }
  // 无人机列表数据删除
export function droneDelete(data) {
    return request({
      url: '/roadProducts/droneTask/delete',
      method: 'post',
      data: data
    })
}
// 获取无人机数据详情
export function getDroneDetail(id){
       return request({
      url: `/roadProducts/droneTask/info/${id}`,
      method: 'get',
    })
}

// 新增无人机任务
export function addDroneWork(data){
  return request({
      url: '/roadProducts/droneTask/insert',
      method: 'post',
      data: data
  })
}

// 修改无人机任务
export function updateDrone(data){
    return request({
      url: '/roadProducts/droneTask/update',
      method: 'post',
      data: data
  })
}

// 更新派发
export function updateDispatch(data){
      return request({
      url: '/roadProducts/droneTask/updateDispatch',
      method: 'post',
      data: data
  })
}

// 取消无人机任务
export function cancelDroneWork(data){
        return request({
      url: '/roadProducts/droneTask/cancel',
      method: 'post',
      data: data
  })
}