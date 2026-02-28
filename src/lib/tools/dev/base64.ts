/**
 * 工具百宝箱 - Base64 编解码工具
 * Base64 Encode/Decode Tool
 */

import type { ToolInput, ToolOutput } from '@/lib/types';

/**
 * Base64 编码
 * @param input - 包含要编码文本的输入
 * @returns 编码后的结果
 */
export async function encodeBase64(input: ToolInput): Promise<ToolOutput> {
  try {
    const { text } = input;

    if (!text) {
      return { success: false, error: '请输入要编码的内容' };
    }

    const result = btoa(unescape(encodeURIComponent(text)));

    return {
      success: true,
      data: result,
      preview: result.substring(0, 200),
    };
  } catch (error) {
    return {
      success: false,
      error: `编码失败: ${(error as Error).message}`,
    };
  }
}

/**
 * Base64 解码
 * @param input - 包含要解码文本的输入
 * @returns 解码后的结果
 */
export async function decodeBase64(input: ToolInput): Promise<ToolOutput> {
  try {
    const { text } = input;

    if (!text) {
      return { success: false, error: '请输入要解码的内容' };
    }

    const result = decodeURIComponent(escape(atob(text)));

    return {
      success: true,
      data: result,
      preview: result.substring(0, 200),
    };
  } catch (error) {
    return {
      success: false,
      error: `解码失败: ${(error as Error).message}`,
    };
  }
}
