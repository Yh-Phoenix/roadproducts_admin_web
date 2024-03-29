// 清障救援管理-月报
import request from '@/utils/request'

//清障救援-月报
export function monthTotalStat(data) {
  return request({
    url: `/statistics/qz/monthTotalStat`,
    method: 'post',
    data
  })
}