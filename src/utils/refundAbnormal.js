/**
 * Copyright © ShopeX （http://www.shopex.cn）. All rights reserved.
 * See LICENSE file for license details.
 */

const ABNORMAL_REFUND_STATUSES = ['PAY_AFTER_CANCEL', 'DUP_PAY']

export function isAbnormalRefundStatus(status) {
  return ABNORMAL_REFUND_STATUSES.includes(status)
}

/**
 * 与后端 AftersalesRefundService::isTradeFinishAbnormalRefund 对齐（基于错误日志 data_json）。
 */
export function isTradeFinishAbnormalRefundFromErrorLog(row) {
  if (!row || !row.data_json) {
    return false
  }
  let data
  try {
    data = typeof row.data_json === 'string' ? JSON.parse(row.data_json) : row.data_json
  } catch (e) {
    return false
  }
  const status = String(data.refund_status || '')
  if (ABNORMAL_REFUND_STATUSES.includes(status)) {
    return true
  }
  if (
    status === 'PROCESSING' &&
    Number(data.refund_type) === 1 &&
    Number(data.return_freight) === 0 &&
    !data.aftersales_bn
  ) {
    return true
  }
  return false
}

export function canShowRefundErrorLogResubmit(row) {
  return row && row.is_resubmit === false && !isTradeFinishAbnormalRefundFromErrorLog(row)
}