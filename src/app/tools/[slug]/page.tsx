/**
 * 工具百宝箱 - 工具详情页
 * Tool Page
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getToolBySlug, getToolsByCategory, categories } from '@/lib/config/tools';
import { Button, Card, CardContent, Textarea } from '@/components/ui';
import type { ToolConfig, Category } from '@/lib/types';

/** 工具内容组件 */
function ToolContent({
  tool,
  category,
  relatedTools,
}: {
  tool: ToolConfig;
  category?: Category;
  relatedTools: ToolConfig[];
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* 面包屑导航 */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary-600">
            首页
          </Link>
          <span>/</span>
          {category && (
            <>
              <Link
                href={`/category/${category.type}`}
                className="hover:text-primary-600"
              >
                {category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-gray-900">{tool.name}</span>
        </nav>

        {/* 工具标题 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{tool.icon}</span>
            <h1 className="text-3xl font-bold text-gray-900">{tool.name}</h1>
          </div>
          <p className="text-gray-600">{tool.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主内容区 */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardContent>
                <h2 className="font-semibold text-gray-900 mb-4">输入</h2>
                <Textarea
                  placeholder={
                    tool.inputType === 'url'
                      ? '请输入链接地址...'
                      : '请输入内容...'
                  }
                  className="min-h-[150px] mb-4"
                />
                <div className="flex gap-3">
                  <Button className="flex-1">开始处理</Button>
                  <Button variant="secondary">清空</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h2 className="font-semibold text-gray-900 mb-4">输出</h2>
                <div className="min-h-[150px] bg-gray-50 rounded-xl p-4 flex items-center justify-center text-gray-400">
                  处理结果将显示在这里
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 侧边栏 */}
          <div>
            {/* 相关推荐 */}
            {relatedTools.length > 0 && (
              <Card>
                <CardContent>
                  <h3 className="font-semibold text-gray-900 mb-4">相关推荐</h3>
                  <div className="space-y-3">
                    {relatedTools.map((relatedTool) => (
                      <Link
                        key={relatedTool.id}
                        href={`/tools/${relatedTool.slug}`}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-xl">{relatedTool.icon}</span>
                        <div>
                          <div className="font-medium text-gray-900 text-sm">
                            {relatedTool.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {relatedTool.usageCount.toLocaleString()} 次使用
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** 生成静态路由参数 */
export async function generateStaticParams() {
  const { toolsConfig } = await import('@/lib/config/tools');
  return toolsConfig.map((tool) => ({ slug: tool.slug }));
}

/** 工具详情页 */
export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  // 获取相关工具推荐
  const relatedTools = getToolsByCategory(tool.category)
    .filter((t) => t.id !== tool.id)
    .slice(0, 4);

  // 获取分类信息
  const category = categories.find((c) => c.type === tool.category);

  return (
    <ToolContent
      tool={tool}
      category={category}
      relatedTools={relatedTools}
    />
  );
}
