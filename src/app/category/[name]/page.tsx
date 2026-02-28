'use client';

/**
 * 工具百宝箱 - 分类页
 * Category Page
 */

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getCategoryBySlug, getToolsByCategory, categories } from '@/lib/config/tools';
import { ToolGrid } from '@/components/tools';
import type { Category } from '@/lib/types';

/** 分类内容组件 */
function CategoryContent({ category, tools }: { category: Category; tools: any[] }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* 面包屑导航 */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary-600">
            首页
          </Link>
          <span>/</span>
          <span className="text-gray-900">{category.name}</span>
        </nav>

        {/* 分类标题 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-4xl w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: category.color + '20' }}
            >
              {category.icon}
            </span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{category.name}</h1>
              <p className="text-gray-600">{category.description}</p>
            </div>
          </div>
        </div>

        {/* 工具列表 */}
        <div className="mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">
            共 {tools.length} 个工具
          </h2>
        </div>

        <ToolGrid tools={tools} />
      </div>
    </div>
  );
}

/** 分类页 */
export default function CategoryPage() {
  const params = useParams();
  const name = params?.name as string;
  
  const category = getCategoryBySlug(name);
  
  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">分类不存在</h1>
          <Link href="/" className="text-primary-600 hover:underline">
            返回首页
          </Link>
        </div>
      </div>
    );
  }
  
  const tools = getToolsByCategory(name);

  return <CategoryContent category={category} tools={tools} />;
}
