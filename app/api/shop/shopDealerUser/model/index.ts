import type { PageParam } from '@/api';

/**
 * 分销商用户记录表
 */
export interface ShopDealerUser {
  // 主键ID
  id?: number;
  // 自增ID
  userId?: number;
  // 姓名
  realName?: string;
  // 手机号
  mobile?: string;
  // 支付密码
  payPassword?: string;
  // 当前可提现佣金
  money?: string;
  // 已冻结佣金
  freezeMoney?: string;
  // 累积提现佣金
  totalMoney?: string;
  // 佣金比例
  rate?: string;
  // 单价
  price?: string;
  // 推荐人用户ID
  refereeId?: number;
  // 成员数量(一级)
  firstNum?: number;
  // 成员数量(二级)
  secondNum?: number;
  // 成员数量(三级)
  thirdNum?: number;
  // 专属二维码
  qrcode?: string;
  // 是否删除
  isDelete?: number;
  // 租户id
  tenantId?: number;
  // 创建时间
  createTime?: string | Date;
  // 修改时间
  updateTime?: string | Date;
  // 扩展字段，用于编辑表单
  shopDealerUserId?: number;
  shopDealerUserName?: string;
  status?: number;
  comments?: string;
  sortNumber?: number;
  image?: string;
}

/**
 * 分销商用户记录表搜索条件
 */
export interface ShopDealerUserParam extends PageParam {
  id?: number;
  keywords?: string;
}
