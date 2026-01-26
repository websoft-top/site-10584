import type { PageParam } from '@/api/index';

/**
 * 商品优惠券表
 */
export interface ShopGoodsCoupon {
  //
  id?: number;
  // 商品id
  goodsId?: number;
  // 优惠劵id
  issueCouponId?: number;
  // 排序(数字越小越靠前)
  sortNumber?: number;
  // 状态, 0正常, 1冻结
  status?: number;
  // 是否删除, 0否, 1是
  deleted?: number;
  // 用户ID
  userId?: number;
  // 租户id
  tenantId?: number;
  // 注册时间
  createTime?: string;
  // 修改时间
  updateTime?: string;
  // 备注
  comments?: string;
}

/**
 * 商品优惠券表搜索条件
 */
export interface ShopGoodsCouponParam extends PageParam {
  id?: number;
  keywords?: string;
}
