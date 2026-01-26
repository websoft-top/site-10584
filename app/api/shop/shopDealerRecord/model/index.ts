import type { PageParam } from '@/api';

/**
 * 客户跟进情况
 */
export interface ShopDealerRecord {
  // ID
  id?: number;
  // 上级id, 0是顶级
  parentId?: number;
  // 客户ID
  dealerId?: number;
  // 内容
  content?: string;
  // 用户ID
  userId?: number;
  // 排序(数字越小越靠前)
  sortNumber?: number;
  // 备注
  comments?: string;
  // 状态, 0待处理, 1已完成
  status?: number;
  // 是否删除, 0否, 1是
  deleted?: number;
  // 租户id
  tenantId?: number;
  // 创建时间
  createTime?: string;
  // 修改时间
  updateTime?: string;
}

/**
 * 客户跟进情况搜索条件
 */
export interface ShopDealerRecordParam extends PageParam {
  id?: number;
  keywords?: string;
}
