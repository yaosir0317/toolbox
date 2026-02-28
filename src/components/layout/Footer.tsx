/**
 * 工具百宝箱 - Footer 组件
 * Footer Component
 */

import Link from 'next/link';

/**
 * Footer 组件 - 页面底部
 * 包含版权信息和链接
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="container-custom py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* 版权信息 */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>© {currentYear} 工具百宝箱</span>
            <span className="hidden md:inline">·</span>
            <span className="hidden md:inline">让工具更简单</span>
          </div>

          {/* 链接 */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              首页
            </Link>
            <Link
              href="/category/social"
              className="text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              社媒提取
            </Link>
            <Link
              href="/category/image"
              className="text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              图片处理
            </Link>
            <Link
              href="/category/dev"
              className="text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              开发工具
            </Link>
            <Link
              href="/category/creative"
              className="text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              创意工具
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
