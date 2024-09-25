import Vue from 'vue'
// 防抖
export function debounce(fn, time = 300) {
  let timer = null
  return function (...args) {
    const self = this
    if (timer) clearTimeOut(timer)
    timer = setTimeOut(() => {
      fn.apply(self, args)
    }, time)
  }
}
// 节流
export function throttle(fn, time = 300) {
  let timer = null;
  return function (...args) {
    if (timer) return false;
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, time);
  }
}
// 深拷贝
export function deepClone(obj) {
  if (typeof obj !== 'object' || obj === null) {
      return obj;
  }

  let clone = Array.isArray(obj) ? [] : {};

  for (let key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
          clone[key] = deepClone(obj[key]);
      }
  }

  return clone;
}



// 保留小数点多少位 number-原数字  decimalPlaces-保留位数
export function truncateDecimal(number,decimalPlaces=6) {
  const strNumber = number.toString();
  const decimalIndex = strNumber.indexOf('.');

  if (decimalIndex === -1) {
    return strNumber; // 如果没有小数点，直接返回原数值
  } else {
    return strNumber.slice(0, decimalIndex+decimalPlaces+1); // 默认截取小数点后6位
  }
}


function S4() {
  return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
}

// 生成UUID
export const uuid = () => {
  return (S4() + S4() + S4() + S4() + S4() + S4() + S4() + S4()).toUpperCase();
};


export function deepCopy(target) {
  if (typeof target == 'object') {
    const result = Array.isArray(target) ? [] : {}
    for (const key in target) {
      if (typeof target[key] == 'object') {
        result[key] = deepCopy(target[key])
      } else {
        result[key] = target[key]
      }
    }

    return result
  }

  return target
}

export function swap(arr, i, j) {
  const temp = arr[i]
  Vue.set(arr, i, arr[j])
  Vue.set(arr, j, temp)
}

export function $(selector) {
  return document.querySelector(selector)
}

const components = ['VText', 'RectShape', 'CircleShape']
export function isPreventDrop(component) {
  return !components.includes(component) && !component.startsWith('SVG')
}
/**
 * Base64字符串转File文件
 * @param {String} base64 Base64字符串(字符串不包含Data URI scheme)
 * @param {String} filename 文件名称
 * @param {String} type 文件类型(例如：image/png)
 */
export function base64toFile(base64, filename, type) {
  // 将base64转为Unicode规则编码
  let bstr = window.atob(base64);
  let n = bstr.length;
  let u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n); // 转换编码后才可以使用charCodeAt 找到Unicode编码
  }
  return new File([u8arr], filename, {
    type: type
  });
}
/**
 * Base64字符串转二进制流
 * @param {String} base64 Base64字符串(字符串不包含Data URI scheme)
 * @param {String} type 文件类型(例如：image/png)
 */
export function base64toBlob(base64, type) {
  // 将base64转为Unicode规则编码
  let bstr = atob(base64),
    n = bstr.length,
    u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n); // 转换编码后才可以使用charCodeAt 找到Unicode编码
  }
  return new Blob([u8arr], {
    type,
  })
}