/**
 * 工具百宝箱 - 分类类型定义
 * Category Type Definitions
 */

/** 分类类型 */
export type CategoryType = 'social' | 'image' | 'dev' | 'creative';

/** 分类配置 */
export interface Category {
  id: string;
  type: CategoryType;
  name: string;
  nameEn: string;
  icon: string;
  description: string;
  color: string;
  toolCount: number;
}

/** 分类颜色映射 */
export const categoryColors: Record<CategoryType, string> = {
  social: '#6366F1',
  image: '#8B5CF6',
  dev: '#10B981',
  creative: '#F59E0B',
};

/** 分类图标映射 */
export const categoryIcons: Record<CategoryType, string> = {
  social: '📱',
  image: '🖼',
  dev: '💻',
  creative: '✨',
};
