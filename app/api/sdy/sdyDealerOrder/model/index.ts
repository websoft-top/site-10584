import type { PageParam } from '@/api';

/**
 * 分销商订单记录表
 */
export interface ShopDealerOrder {
  // 主键ID
  id?: number;
  // 客户名称
  title?: string;
  // 买家用户ID
  userId?: number;
  // 业务员
  nickname?: string;
  // 订单编号
  orderNo?: string;
  // 订单总金额(不含运费)
  orderPrice?: string;
  // 价格
  price?: string;
  // 结算金额
  settledPrice?: string;
  // 换算成度
  degreePrice?: string;
  // 汇率
  rate?: number;
  // 月份
  month?: string;
  // 实发金额
  payPrice?: string;
  // 分销商用户id(一级)
  firstUserId?: number;
  // 分销商用户id(二级)
  secondUserId?: number;
  // 分销商用户id(三级)
  thirdUserId?: number;
  // 一级分销商昵称
  firstNickname?: string;
  // 二级分销商昵称
  secondNickname?: string;
  // 三级分销商昵称
  thirdNickname?: string;
  // 分销佣金(一级)
  firstMoney?: string;
  // 分销佣金(二级)
  secondMoney?: string;
  // 分销佣金(三级)
  thirdMoney?: string;
  // 订单是否失效(0未失效 1已失效)
  isInvalid?: number;
  // 佣金结算(0未结算 1已结算)
  isSettled?: number;
  // 结算时间
  settleTime?: number;
  // 商城ID
  tenantId?: number;
  // 创建时间
  createTime?: string;
  // 修改时间
  updateTime?: string;
}

/**
 * 分销商订单记录表搜索条件
 */
export interface ShopDealerOrderParam extends PageParam {
  id?: number;
  orderId?: number;
  orderNo?: string;
  productName?: string;
  userId?: number;
  isInvalid?: number;
  isSettled?: number;
  keywords?: string;
}
