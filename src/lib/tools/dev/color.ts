/**
 * 工具百宝箱 - 颜色转换工具
 * Color Convert Tool
 */

import type { ToolInput, ToolOutput } from '@/lib/types';

/** 颜色格式类型 */
type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsb';

/** 颜色值对象 */
interface ColorValues {
  hex: string;
  rgb: string;
  hsl: string;
  hsb: string;
}

/**
 * HEX 转 RGB
 */
function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) throw new Error('Invalid hex color');
  return [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)];
}

/**
 * RGB 转 HSL
 */
function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

/**
 * RGB 转 HSB
 */
function rgbToHsb(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;

  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const bVal = max;

  if (max !== min) {
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(bVal * 100)];
}

/**
 * 转换颜色
 * @param input - 包含颜色值和目标格式的输入
 * @returns 转换后的结果
 */
export function convertColor(input: ToolInput): ToolOutput {
  try {
    const { text, options } = input;
    const targetFormat = ((options?.format as string) || 'rgb') as ColorFormat;

    if (!text) {
      return { success: false, error: '请输入颜色值' };
    }

    let hex = text.trim();
    // 自动添加 # 前缀
    if (!hex.startsWith('#')) {
      hex = '#' + hex;
    }

    const [r, g, b] = hexToRgb(hex);
    const [h, s, l] = rgbToHsl(r, g, b);
    const [hHsb, sHsb, bHsb] = rgbToHsb(r, g, b);

    const colors: ColorValues = {
      hex: hex.toUpperCase(),
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${h}, ${s}%, ${l}%)`,
      hsb: `hsb(${hHsb}, ${sHsb}%, ${bHsb}%)`,
    };

    return {
      success: true,
      data: {
        ...colors,
      },
    };
  } catch (error) {
    return { success: false, error: `颜色转换失败: ${(error as Error).message}` };
  }
}
