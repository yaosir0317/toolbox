/**
 * 工具百宝箱 - ToolCard 组件
 * Tool Card Component
 */

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { ToolConfig } from '@/lib/types';

/**
 * ToolCard 组件 - 工具卡片
 * 显示工具的基本信息：图标、名称、描述、使用次数、评分
 */
interface ToolCardProps {
  tool: ToolConfig;
  index?: number;
}

export function ToolCard({ tool, index = 0 }: ToolCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/tools/${tool.slug}`}>
        <div className="group relative bg-white rounded-2xl p-5 border border-gray-100 shadow-sm card-hover">
          {/* 图标区域 */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl"
            style={{
              background: `linear-gradient(135deg, ${tool.category === 'social' ? '#EEF2FF' : tool.category === 'image' ? '#F3E8FF' : tool.category === 'dev' ? '#ECFDF5' : '#FEF3C7'}, ${tool.category === 'social' ? '#C7D2FE' : tool.category === 'image' ? '#E9D5FF' : tool.category === 'dev' ? '#D1FAE5' : '#FDE68A'})`,
            }}
          >
            {tool.icon}
          </div>

          {/* 标题 */}
          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {tool.name}
          </h3>

          {/* 描述 */}
          <p className="text-sm text-gray-500 line-clamp-2 mb-4">
            {tool.description}
          </p>

          {/* 底部信息 */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{tool.usageCount.toLocaleString()} 次使用</span>
            <div className="flex items-center">
              <span className="text-warning-500">★</span>
              <span className="ml-1">{tool.rating}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
