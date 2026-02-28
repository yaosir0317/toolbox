/**
 * 小红书提取 API
 * 基于 redbook.py 转换为 TypeScript
 */

import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

/** 小红书提取结果类型 */
interface XiaohongshuResult {
  content: string;
  image_urls: string[];
  video_urls: string[];
  author?: string;
  title?: string;
  avatar?: string;
  like_count?: number;
  collect_count?: number;
  comment_count?: number;
}

/**
 * 从分享链接中提取小红书 URL
 */
function extractXhsUrl(shareInfo: string): string | null {
  const urlMatch = shareInfo.match(/http[^\s]+/);
  if (urlMatch) {
    return urlMatch[0];
  }
  return null;
}

/**
 * 获取小红书帖子内容
 */
async function getXiaohongshuPost(shareLink: string): Promise< XiaohongshuResult> {
  const headers = {
    'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
    'accept-language': 'zh-CN,zh;q=0.9,en;q=0.8',
    'priority': 'u=0, i',
    'sec-ch-ua': '"Not(A:Brand";v="99", "Google Chrome";v="133", "Chromium";v="133"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'sec-fetch-dest': 'document',
    'sec-fetch-mode': 'navigate',
    'sec-fetch-site': 'none',
    'sec-fetch-user': '?1',
    'upgrade-insecure-requests': '1',
    'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36',
  };

  const result: XiaohongshuResult = {
    content: '解析失败',
    image_urls: [],
    video_urls: [],
  };

  try {
    const response = await axios.get(shareLink, {
      headers,
      timeout: 30000,
    });

    // 从页面中提取 __INITIAL_STATE__
    const html = response.data;
    const match = html.match(/window\.__INITIAL_STATE__=([\s\S]*?)<\/script>/);

    if (!match) {
      console.log('未匹配到内容');
      return result;
    }

    let jsonStr = match[1];
    // 处理 undefined
    jsonStr = jsonStr.replace(/undefined/g, 'null');
    
    // URL 解码
    const decoded = decodeURIComponent(jsonStr);
    const data = JSON.parse(decoded);

    // 提取笔记数据
    const noteMap = data?.note?.noteDetailMap;
    if (!noteMap) {
      return result;
    }

    for (const [key, value] of Object.entries(noteMap)) {
      const note = (value as any)?.note;
      if (!note) continue;

      // 提取标题和描述
      result.title = note.title || '';
      result.content = (note.desc || '') + '\n' + (result.content === '解析失败' ? '' : result.content);

      // 提取作者信息
      if (note.user) {
        result.author = note.user.nickname || '';
        result.avatar = note.user.avatar || '';
      }

      // 提取统计数据
      result.like_count = note.interactInfo?.likedCount || 0;
      result.collect_count = note.interactInfo?.collectedCount || 0;
      result.comment_count = note.interactInfo?.commentCount || 0;

      // 提取图片
      const imageList = note.imageList || [];
      for (const img of imageList) {
        if (img?.urlDefault) {
          result.image_urls.push(img.urlDefault);
        }
      }

      // 提取视频
      const video = note.video;
      if (video?.media?.stream) {
        const streams = Object.values(video.media.stream);
        for (const stream of streams) {
          const streamList = stream as any[];
          for (const item of streamList) {
            if (item?.masterUrl) {
              result.video_urls.push(item.masterUrl);
            }
          }
        }
      }
    }

    // 清理内容
    if (result.content === '解析失败' || !result.content) {
      result.content = '未找到内容';
    }

  } catch (error) {
    console.error('请求失败:', error);
    result.content = `解析失败: ${(error as Error).message}`;
  }

  return result;
}

/**
 * POST API 处理函数
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, shareText } = body;

    // 从分享文本或直接 URL 中提取链接
    const xhsUrl = url || extractXhsUrl(shareText || '');

    if (!xhsUrl) {
      return NextResponse.json(
        { success: false, error: '请提供有效的小红书链接' },
        { status: 400 }
      );
    }

    // 验证是否为小红书链接
    if (!xhsUrl.includes('xiaohongshu.com') && !xhsUrl.includes('xhslink.com')) {
      return NextResponse.json(
        { success: false, error: '请提供有效的小红书链接' },
        { status: 400 }
      );
    }

    const result = await getXiaohongshuPost(xhsUrl);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('API 错误:', error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

/**
 * GET API 处理函数 - 用于测试
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json(
      { success: false, error: '请提供 url 参数' },
      { status: 400 }
    );
  }

  try {
    const result = await getXiaohongshuPost(url);
    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
