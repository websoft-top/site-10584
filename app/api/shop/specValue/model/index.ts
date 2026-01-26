import type { PageParam } from '@/api';

/**
 * 规格值
 */
export interface SpecValue {
  // 规格值ID
  specValueId?: number;
  // 规格值
  specValue?: string;
  // 规格组ID
  specId?: number;
  // 描述
  comments?: string;
  // 排序
  sortNumber?: number;
  // 租户id
  tenantId?: number;
  key?: string;
  label?: string;
  value?: string;
  detail?: [string];
  specName?: string;
}

/**
 * 规格值搜索条件
 */
export interface SpecValueParam extends PageParam {
  specValueId?: number;
  specId?: number;
  keywords?: string;
}
