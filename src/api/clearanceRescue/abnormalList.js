// 清障救援管理-异常数据列表
import request from '@/utils/request'
// 异常数据列表
export function abnormalDataList(data) {
    return request({
        url: '/statistics/qz/abnormalDataList',
        method: 'post',
        data: data
    })
}


// 异常修改时间
export function changeNormalTime(data){
    return request({
      url:`/roadProducts/clearanceRescue/updateTime`,
      method:'patch',
      data
    })
  }