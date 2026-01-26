import type { PageParam } from '@/api';

/**
 * 分销商推荐关系表
 */
export interface ShopDealerReferee {
  // 主键ID
  id?: number;
  // 分销商用户ID
  dealerId?: number;
  // 分销商名称
  dealerName?: string;
  // 分销商头像
  dealerAvatar?: string;
  // 分销商手机号
  dealerPhone?: string;
  // 用户id(被推荐人)
  userId?: number;
  // 昵称
  nickname?: string;
  // 头像
  avatar?: string;
  // 别名
  alias?: string;
  // 手机号
  phone?: string;
  // 推荐关系层级(1,2,3)
  level?: number;
  // 商城ID
  tenantId?: number;
  // 创建时间
  createTime?: string;
  // 修改时间
  updateTime?: string;
}

/**
 * 分销商推荐关系表搜索条件
 */
export interface ShopDealerRefereeParam extends PageParam {
  id?: number;
  dealerId?: number;
  userId?: number;
  level?: number;
  startTime?: string;
  endTime?: string;
  keywords?: string;
}