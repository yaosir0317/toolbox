/**
 * 工具百宝箱 - CategoryFilter 组件
 * Category Filter Component
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import type { Category } from '@/lib/types';

/**
 * CategoryFilter 组件 - 分类筛选
 * 显示所有分类标签，支持点击筛选
 */
interface CategoryFilterProps {
  categories: Category[];
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap gap-3 mb-10">
      {/* 全部工具 */}
      <Link href="/">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            inline-flex items-center gap-2 px-4 py-2 rounded-full
            font-medium text-sm
            transition-all duration-200
            ${pathname === '/'
              ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }
          `}
        >
          <span>🏠</span>
          <span>全部工具</span>
        </motion.button>
      </Link>

      {/* 分类标签 */}
      {categories.map((category) => (
        <Link key={category.id} href={`/category/${category.type}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-full
              font-medium text-sm
              transition-all duration-200
              ${pathname === `/category/${category.type}`
                ? 'text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }
            `}
            style={{
              backgroundColor: pathname === `/category/${category.type}` ? category.color : undefined,
            }}
          >
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </motion.button>
        </Link>
      ))}
    </div>
  );
}
