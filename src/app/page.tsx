'use client';

/**
 * 工具百宝箱 - 首页
 * Home Page
 */

import { categories, getPopularTools } from '@/lib/config/tools';
import { CategoryFilter, ToolGrid } from '@/components/tools';

/**
 * 首页组件
 * 显示所有工具和分类筛选
 */
export default function HomePage() {
  const popularTools = getPopularTools(20);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero 区域 */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-custom py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
              你的随身工具箱
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              简单、高效、无需下载。所有工具随时可用。
            </p>
            
            {/* 搜索框 */}
            <div className="max-w-lg mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索工具..."
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-base
                           focus:bg-white focus:border-primary-400 focus:outline-none
                           transition-all duration-200 shadow-sm"
                />
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 工具列表区域 */}
      <section className="container-custom py-12">
        {/* 分类筛选 */}
        <CategoryFilter categories={categories} />

        {/* 工具网格 */}
        <ToolGrid tools={popularTools} />
      </section>
    </div>
  );
}
