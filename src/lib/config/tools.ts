/**
 * 工具百宝箱 - 工具配置
 * Tool Configuration
 */

import type { Category, CategoryType, ToolConfig } from '@/lib/types';

/** 分类配置列表 */
export const categories: Category[] = [
  {
    id: 'social',
    type: 'social',
    name: '社媒提取',
    nameEn: 'Social Media',
    icon: '📱',
    description: '从社交媒体平台提取内容',
    color: '#6366F1',
    toolCount: 4,
  },
  {
    id: 'image',
    type: 'image',
    name: '图片处理',
    nameEn: 'Image Tools',
    icon: '🖼',
    description: '图片压缩、转换、拼接',
    color: '#8B5CF6',
    toolCount: 4,
  },
  {
    id: 'dev',
    type: 'dev',
    name: '开发工具',
    nameEn: 'Developer Tools',
    icon: '💻',
    description: '开发者常用的格式化工具',
    color: '#10B981',
    toolCount: 6,
  },
  {
    id: 'creative',
    type: 'creative',
    name: '创意工具',
    nameEn: 'Creative Tools',
    icon: '✨',
    description: '二维码、文字图片等创意工具',
    color: '#F59E0B',
    toolCount: 5,
  },
];

/** 工具配置列表 - 不含处理函数 */
export const toolsConfig: ToolConfig[] = [
  // ===== 社媒提取 =====
  {
    id: 'xiaohongshu',
    slug: 'xiaohongshu',
    name: '小红书提取',
    description: '输入小红书分享链接，提取正文、图片、作者信息',
    icon: '📕',
    category: 'social',
    priority: 'P0',
    tags: ['提取', '图片', '文案'],
    inputType: 'url',
    outputType: 'mixed',
    usageCount: 12453,
    rating: 4.8,
  },
  {
    id: 'douyin',
    slug: 'douyin',
    name: '抖音提取',
    description: '输入抖音视频/图文链接，提取文案和素材',
    icon: '🎵',
    category: 'social',
    priority: 'P0',
    tags: ['提取', '视频', '文案'],
    inputType: 'url',
    outputType: 'mixed',
    usageCount: 8921,
    rating: 4.7,
  },
  {
    id: 'weibo',
    slug: 'weibo',
    name: '微博提取',
    description: '提取微博正文和图片',
    icon: '📱',
    category: 'social',
    priority: 'P1',
    tags: ['提取', '图片', '文案'],
    inputType: 'url',
    outputType: 'mixed',
    usageCount: 5621,
    rating: 4.5,
  },
  {
    id: 'bilibili',
    slug: 'bilibili',
    name: 'B站提取',
    description: '提取B站视频标题、描述、封面',
    icon: '📺',
    category: 'social',
    priority: 'P1',
    tags: ['提取', '视频', '封面'],
    inputType: 'url',
    outputType: 'mixed',
    usageCount: 4532,
    rating: 4.6,
  },

  // ===== 图片处理 =====
  {
    id: 'image-compress',
    slug: 'image-compress',
    name: '图片压缩',
    description: '智能压缩图片，支持PNG/JPG/WebP',
    icon: '🖼',
    category: 'image',
    priority: 'P0',
    tags: ['压缩', '优化', 'PNG', 'JPG'],
    inputType: 'file',
    outputType: 'file',
    usageCount: 15678,
    rating: 4.9,
  },
  {
    id: 'image-convert',
    slug: 'image-convert',
    name: '图片格式转换',
    description: '支持JPG、PNG、WebP、GIF格式互转',
    icon: '🔄',
    category: 'image',
    priority: 'P0',
    tags: ['转换', '格式', 'PNG', 'JPG', 'WebP'],
    inputType: 'file',
    outputType: 'file',
    usageCount: 11234,
    rating: 4.8,
  },
  {
    id: 'image-merge',
    slug: 'image-merge',
    name: '图片拼接',
    description: '横拼、竖拼、网格拼多种模式',
    icon: '➕',
    category: 'image',
    priority: 'P1',
    tags: ['拼接', '合并', '横拼', '竖拼'],
    inputType: 'file',
    outputType: 'file',
    usageCount: 7823,
    rating: 4.6,
  },
  {
    id: 'image-remove-bg',
    slug: 'image-remove-bg',
    name: '照片去背景',
    description: 'AI自动抠图，去除背景',
    icon: '✂️',
    category: 'image',
    priority: 'P2',
    tags: ['抠图', '去背景', 'AI'],
    inputType: 'file',
    outputType: 'image',
    usageCount: 5432,
    rating: 4.7,
  },

  // ===== 开发工具 =====
  {
    id: 'json-format',
    slug: 'json-format',
    name: 'JSON格式化',
    description: '美化、压缩、校验JSON',
    icon: '📄',
    category: 'dev',
    priority: 'P0',
    tags: ['JSON', '格式化', '压缩', '校验'],
    inputType: 'textarea',
    outputType: 'text',
    usageCount: 23456,
    rating: 4.9,
  },
  {
    id: 'url-encode',
    slug: 'url-encode',
    name: 'URL编码/解码',
    description: '编码或解码URL字符串',
    icon: '🔗',
    category: 'dev',
    priority: 'P0',
    tags: ['URL', '编码', '解码'],
    inputType: 'text',
    outputType: 'text',
    usageCount: 18765,
    rating: 4.8,
  },
  {
    id: 'base64',
    slug: 'base64',
    name: 'Base64编码/解码',
    description: '文本或图片Base64互转',
    icon: '🔠',
    category: 'dev',
    priority: 'P0',
    tags: ['Base64', '编码', '解码'],
    inputType: 'textarea',
    outputType: 'text',
    usageCount: 14532,
    rating: 4.7,
  },
  {
    id: 'color-convert',
    slug: 'color-convert',
    name: '颜色转换',
    description: 'HEX、RGB、HSL、HSB颜色互转',
    icon: '🎨',
    category: 'dev',
    priority: 'P1',
    tags: ['颜色', 'HEX', 'RGB', 'HSL'],
    inputType: 'text',
    outputType: 'text',
    usageCount: 9876,
    rating: 4.6,
  },
  {
    id: 'timestamp',
    slug: 'timestamp',
    name: '时间戳转换',
    description: 'Unix时间戳与日期互转',
    icon: '⏰',
    category: 'dev',
    priority: 'P1',
    tags: ['时间戳', '日期', 'Unix'],
    inputType: 'text',
    outputType: 'text',
    usageCount: 8765,
    rating: 4.5,
  },
  {
    id: 'jwt-decode',
    slug: 'jwt-decode',
    name: 'JWT解码',
    description: '解析JWT Token内容',
    icon: '🔐',
    category: 'dev',
    priority: 'P2',
    tags: ['JWT', 'Token', '解码'],
    inputType: 'text',
    outputType: 'json',
    usageCount: 6543,
    rating: 4.7,
  },

  // ===== 创意工具 =====
  {
    id: 'qrcode-generate',
    slug: 'qrcode-generate',
    name: '二维码生成',
    description: '链接或文本生成二维码',
    icon: '⬛',
    category: 'creative',
    priority: 'P0',
    tags: ['二维码', '生成', '链接'],
    inputType: 'text',
    outputType: 'image',
    usageCount: 19876,
    rating: 4.9,
  },
  {
    id: 'qrcode-parse',
    slug: 'qrcode-parse',
    name: '二维码解析',
    description: '识别图片二维码内容',
    icon: '📷',
    category: 'creative',
    priority: 'P0',
    tags: ['二维码', '识别', '解析'],
    inputType: 'file',
    outputType: 'text',
    usageCount: 12345,
    rating: 4.8,
  },
  {
    id: 'text2image',
    slug: 'text2image',
    name: '文字转图片',
    description: '生成漂亮的文字图片',
    icon: '✍',
    category: 'creative',
    priority: 'P1',
    tags: ['文字', '图片', '生成'],
    inputType: 'textarea',
    outputType: 'image',
    usageCount: 8765,
    rating: 4.6,
  },
  {
    id: 'fancy-text',
    slug: 'fancy-text',
    name: '艺术字生成',
    description: '花式文字生成',
    icon: '✨',
    category: 'creative',
    priority: 'P2',
    tags: ['艺术字', '花式', '生成'],
    inputType: 'text',
    outputType: 'text',
    usageCount: 6543,
    rating: 4.5,
  },
  {
    id: 'meme-maker',
    slug: 'meme-maker',
    name: '表情包制作',
    description: '文字添加到图片',
    icon: '😄',
    category: 'creative',
    priority: 'P2',
    tags: ['表情包', 'memes', '图片'],
    inputType: 'mixed',
    outputType: 'image',
    usageCount: 5432,
    rating: 4.7,
  },
];

/**
 * 根据 slug 获取工具配置
 */
export function getToolBySlug(slug: string): ToolConfig | undefined {
  return toolsConfig.find((tool) => tool.slug === slug);
}

/**
 * 根据分类获取工具列表
 */
export function getToolsByCategory(category: string): ToolConfig[] {
  return toolsConfig.filter((tool) => tool.category === category);
}

/**
 * 获取热门工具
 */
export function getPopularTools(limit: number = 8): ToolConfig[] {
  return [...toolsConfig].sort((a, b) => b.usageCount - a.usageCount).slice(0, limit);
}

/**
 * 获取分类类型
 */
export function getCategoryByType(type: CategoryType): Category | undefined {
  return categories.find((c) => c.type === type);
}

/**
 * 根据 slug 获取分类
 */
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.type === slug);
}
