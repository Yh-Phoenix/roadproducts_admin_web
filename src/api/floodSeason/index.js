import request from "@/utils/request";
import { parse } from "mathjs";
// 值班人员工单列表
export function listDailyInspection(data) {
 
  return request({
    url: `/roadProducts/dailyInspection/config/page?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "get",
    data: data,
  });
}

// 提交是否有可用资源
export function addDailyInspection(data) {
  return request({
    url: `/roadProducts/dailyInspection/config/add`,
    method: "post",
    data: data,
  });
}

// 提交是否有可用资源
export function deleteDailyInspection(configId) {
  return request({
    url: `/roadProducts/dailyInspection/config/delete/${configId}`,
    method: "get",
  });
}

export function updateDailyInspection(data) {
  return request({
    url: `/roadProducts/dailyInspection/config/update`,
    method: "post",
    data: data,
  });
}
export function queryById(configId) {
  return request({
    url: `/roadProducts/dailyInspection/config/detail/${configId}`,
    method: "get",
  });
}
