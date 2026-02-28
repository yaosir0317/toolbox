'use client';

/**
 * 工具百宝箱 - 小红书提取工具页面
 * Xiaohongshu Extractor Tool Page
 */

import { useState } from 'react';
import Link from 'next/link';
import { getToolBySlug, getToolsByCategory, categories } from '@/lib/config/tools';
import { Button, Card, CardContent, Input } from '@/components/ui';
import type { ToolConfig, Category } from '@/lib/types';

/** 提取结果类型 */
interface ExtractResult {
  success: boolean;
  data?: {
    content: string;
    image_urls: string[];
    video_urls: string[];
    author?: string;
    title?: string;
    avatar?: string;
    like_count?: number;
  };
  error?: string;
}

/** 小红书提取工具内容组件 */
function XiaohongshuTool() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractResult | null>(null);

  const tool = getToolBySlug('xiaohongshu');
  const category = categories.find((c) => c.type === 'social');
  const relatedTools = getToolsByCategory('social').filter((t) => t.id !== 'xiaohongshu').slice(0, 4);

  // 执行提取
  const handleExtract = async () => {
    if (!url.trim()) {
      setResult({ success: false, error: '请输入小红书链接' });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/xiaohongshu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        success: false,
        error: `请求失败: ${(error as Error).message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  // 清空输入
  const handleClear = () => {
    setUrl('');
    setResult(null);
  };

  // 复制内容
  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('复制成功!');
    } catch {
      alert('复制失败');
    }
  };

  // 下载图片
  const handleDownloadImage = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'xiaohongshu-image.jpg';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('下载失败，请复制图片链接后手动下载');
    }
  };

  if (!tool || !category) {
    return <div>工具不存在</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* 面包屑导航 */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary-600">
            首页
          </Link>
          <span>/</span>
          <Link href="/category/social" className="hover:text-primary-600">
            社媒提取
          </Link>
          <span>/</span>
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
            {/* 输入区域 */}
            <Card className="mb-6">
              <CardContent>
                <h2 className="font-semibold text-gray-900 mb-4">输入</h2>
                <Input
                  placeholder="请输入小红书分享链接..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleExtract()}
                  className="mb-4"
                />
                <div className="flex gap-3">
                  <Button
                    className="flex-1"
                    onClick={handleExtract}
                    loading={loading}
                  >
                    {loading ? '提取中...' : '开始提取'}
                  </Button>
                  <Button variant="secondary" onClick={handleClear}>
                    清空
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 输出区域 */}
            <Card>
              <CardContent>
                <h2 className="font-semibold text-gray-900 mb-4">提取结果</h2>
                
                {!result && !loading && (
                  <div className="min-h-[200px] bg-gray-50 rounded-xl p-4 flex items-center justify-center text-gray-400">
                    请输入小红书链接开始提取
                  </div>
                )}

                {loading && (
                  <div className="min-h-[200px] bg-gray-50 rounded-xl p-4 flex items-center justify-center">
                    <div className="flex items-center gap-3">
                      <svg className="animate-spin h-6 w-6 text-primary-500" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span className="text-gray-500">正在提取，请稍候...</span>
                    </div>
                  </div>
                )}

                {result && !result.success && (
                  <div className="min-h-[200px] bg-red-50 rounded-xl p-4">
                    <p className="text-red-600">{result.error}</p>
                  </div>
                )}

                {result && result.success && result.data && (
                  <div className="space-y-4">
                    {/* 作者信息 */}
                    {result.data.author && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        {result.data.avatar && (
                          <img
                            src={result.data.avatar}
                            alt={result.data.author}
                            className="w-10 h-10 rounded-full"
                          />
                        )}
                        <div>
                          <div className="font-medium text-gray-900">{result.data.author}</div>
                          {result.data.like_count !== undefined && (
                            <div className="text-sm text-gray-500">
                              ❤️ {result.data.like_count} 赞
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* 标题 */}
                    {result.data.title && (
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">{result.data.title}</h3>
                      </div>
                    )}

                    {/* 正文内容 */}
                    {result.data.content && (
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">正文</span>
                          <button
                            onClick={() => handleCopy(result.data!.content || '')}
                            className="text-sm text-primary-600 hover:underline"
                          >
                            复制
                          </button>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4 text-gray-700 whitespace-pre-wrap">
                          {result.data.content}
                        </div>
                      </div>
                    )}

                    {/* 图片 */}
                    {result.data.image_urls && result.data.image_urls.length > 0 && (
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">
                            图片 ({result.data.image_urls.length}张)
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {result.data.image_urls.map((imgUrl, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={imgUrl}
                                alt={`图片 ${index + 1}`}
                                className="w-full h-40 object-cover rounded-xl"
                              />
                              <button
                                onClick={() => handleDownloadImage(imgUrl)}
                                className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                下载
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 视频 */}
                    {result.data.video_urls && result.data.video_urls.length > 0 && (
                      <div>
                        <span className="text-sm font-medium text-gray-700 mb-2 block">
                          视频 ({result.data.video_urls.length}个)
                        </span>
                        <div className="space-y-2">
                          {result.data.video_urls.map((videoUrl, index) => (
                            <a
                              key={index}
                              href={videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl text-primary-600 hover:underline"
                            >
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                              视频 {index + 1}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 无内容提示 */}
                    {!result.data.content && 
                     result.data.image_urls?.length === 0 && 
                     result.data.video_urls?.length === 0 && (
                      <div className="text-gray-500 text-center py-4">
                        未提取到内容，可能是链接无效或页面结构已变更
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* 侧边栏 */}
          <div>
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

export default function XiaohongshuPage() {
  return <XiaohongshuTool />;
}
