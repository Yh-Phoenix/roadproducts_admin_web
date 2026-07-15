import CryptoJS from 'crypto-js'

// 海康威视综合安防(Artemis)开放平台凭证
// ⚠️ 安全提示：appSecret 写在前端会随打包产物泄露，浏览器可提取；
//   仅适用于内网管理端。生产环境建议改为「后端代理签名」再转发请求。
const APP_KEY = '24262347'
const APP_SECRET = 'n7FX9C2iFO3sJtNnZxXe'

/**
 * 生成海康 Artemis 请求所需的签名头
 *
 * 签名规则（与海康官方 OpenAPI 签名工具一致）：
 *   stringToSign = HTTPMethod\nAccept\nContent-Type\n{签名头}\n{完整路径}
 *   signature    = Base64( HmacSHA256(stringToSign, appSecret) )
 *
 * @param {Object} opts
 * @param {string} opts.method HTTP 方法，如 POST / GET
 * @param {string} opts.url    接口路径，如 /api/video/v1/cameras/previewURLs
 * @returns {Object} 需合并到请求头的对象（含 x-ca-key / x-ca-signature 等）
 */
export function buildArtemisHeaders({ method, url } = {}) {
  const httpMethod = (method || 'POST').toUpperCase()
  const accept = '*/*'
  const contentType = 'application/json'
  const timestamp = Date.now()

  // 参与签名的请求头：键名小写、按字典序排列；与 x-ca-signature-headers 保持一致
  const signedHeaders = {
    'x-ca-key': APP_KEY,
    'x-ca-timestamp': String(timestamp),
  }
  const sortedKeys = Object.keys(signedHeaders).sort()
  const headersPart = sortedKeys.map(k => `${k}:${signedHeaders[k]}`).join('\n')
  const signatureHeaders = sortedKeys.join(',')

  // 实际请求路径需包含 /artemis 上下文
  const fullUrl = '/artemis' + url

  // 拼接待签名字符串（顺序、换行必须与官方工具完全一致）
  const stringToSign = [httpMethod, accept, contentType, headersPart, fullUrl].join('\n')

  const signature = CryptoJS.HmacSHA256(stringToSign, APP_SECRET).toString(CryptoJS.enc.Base64)

  return {
    Accept: accept,
    'Content-Type': contentType,
    'x-ca-key': APP_KEY,
    'x-ca-timestamp': String(timestamp),
    'x-ca-signature-headers': signatureHeaders,
    'x-ca-signature': signature,
  }
}
