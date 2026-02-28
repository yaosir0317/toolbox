/**
 * 工具百宝箱 - 类型定义
 * ToolBox Type Definitions
 */

import type { CategoryType } from './category';

/** 工具输入类型 */
export type ToolInputType = 'text' | 'textarea' | 'file' | 'url' | 'mixed';

/** 工具输出类型 */
export type ToolOutputType = 'text' | 'image' | 'file' | 'json' | 'mixed';

/** 工具优先级 */
export type ToolPriority = 'P0' | 'P1' | 'P2';

/** 工具输入 */
export interface ToolInput {
  text?: string;
  url?: string;
  file?: File | null;
  options?: Record<string, unknown>;
}

/** 工具输出 */
export interface ToolOutput {
  success: boolean;
  data?: unknown;
  error?: string;
  preview?: string;
}

/** 工具元数据 */
export interface Tool {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  category: CategoryType;
  priority: ToolPriority;
  tags: string[];
  inputType: ToolInputType;
  outputType: ToolOutputType;
  usageCount: number;
  rating: number;
  // 处理函数
  process: (input: ToolInput) => Promise<ToolOutput>;
}

/** 工具配置（不含函数，用于静态配置） */
export interface ToolConfig {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  category: CategoryType;
  priority: ToolPriority;
  tags: string[];
  inputType: ToolInputType;
  outputType: ToolOutputType;
  usageCount: number;
  rating: number;
}
