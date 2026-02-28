/**
 * 工具百宝箱 - JSON 格式化工具
 * JSON Format Tool
 */

import type { ToolInput, ToolOutput } from '@/lib/types';

/**
 * 格式化 JSON
 * @param input - 包含 JSON 文本和选项的输入
 * @returns 格式化后的结果
 */
export async function formatJson(input: ToolInput): Promise<ToolOutput> {
  try {
    const { text, options } = input;

    if (!text) {
      return { success: false, error: '请输入 JSON 内容' };
    }

    const parsed = JSON.parse(text);
    const minify = options?.minify === true;

    const result = minify
      ? JSON.stringify(parsed)
      : JSON.stringify(parsed, null, 2);

    return {
      success: true,
      data: result,
      preview: result.substring(0, 200),
    };
  } catch (error) {
    return {
      success: false,
      error: `JSON 解析错误: ${(error as Error).message}`,
    };
  }
}

/**
 * 校验 JSON
 * @param input - 包含 JSON 文本的输入
 * @returns 校验结果
 */
export async function validateJson(input: ToolInput): Promise<ToolOutput> {
  try {
    const { text } = input;

    if (!text) {
      return { success: false, error: '请输入 JSON 内容' };
    }

    JSON.parse(text);

    return {
      success: true,
      data: { valid: true, message: 'JSON 格式正确' },
    };
  } catch (error) {
    return {
      success: false,
      error: `JSON 格式错误: ${(error as Error).message}`,
    };
  }
}
