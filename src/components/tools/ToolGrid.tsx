/**
 * 工具百宝箱 - ToolGrid 组件
 * Tool Grid Component
 */

import { ToolCard } from './ToolCard';
import type { ToolConfig } from '@/lib/types';

/**
 * ToolGrid 组件 - 工具网格
 * 显示工具卡片网格
 */
interface ToolGridProps {
  tools: ToolConfig[];
}

export function ToolGrid({ tools }: ToolGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {tools.map((tool, index) => (
        <ToolCard key={tool.id} tool={tool} index={index} />
      ))}
    </div>
  );
}
