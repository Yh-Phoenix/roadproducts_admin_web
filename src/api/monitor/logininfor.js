import request from '@/utils/request'

// 查询登录日志详情列表
export function list(query) {
  return request({
    url: '/monitor/logininfor/list',
    method: 'get',
    params: query
  })
}

// 查询登录日志列表
export function listStat(query) {
  return request({
    url: '/monitor/logininfor/listStat',
    method: 'get',
    params: query
  })
}
// 统计操作记录
export function getStat(query) {
  return request({
    url: '/monitor/logininfor/stat',
    method: 'get',
    params: query
  })
}


// 删除登录日志
export function delLogininfor(infoId) {
  return request({
    url: '/monitor/logininfor/' + infoId,
    method: 'delete'
  })
}

// 解锁用户登录状态
export function unlockLogininfor(userName) {
  return request({
    url: '/monitor/logininfor/unlock/' + userName,
    method: 'get'
  })
}

// 清空登录日志
export function cleanLogininfor() {
  return request({
    url: '/monitor/logininfor/clean',
    method: 'delete'
  })
}
// 统计当天登录人数、访问次数
export function getTodayLogin(){
  return request({
    url:'/monitor/logininfor/dayStat',
    method:'get'
  })
}

