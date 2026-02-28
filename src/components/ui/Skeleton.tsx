/**
 * 工具百宝箱 - Skeleton 组件
 * Skeleton Component
 */

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

/**
 * Skeleton 组件 - 加载占位符
 */
export function Skeleton({
  className = '',
  variant = 'rectangular',
  width,
  height,
}: SkeletonProps) {
  const variants = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-xl',
  };

  return (
    <div
      className={`
        skeleton
        ${variants[variant]}
        ${className}
      `}
      style={{
        width: width,
        height: height,
      }}
    />
  );
}

/**
 * SkeletonCard 组件 - 卡片占位符
 */
export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center mb-4">
        <Skeleton variant="circular" width={48} height={48} className="mr-3" />
        <div className="flex-1">
          <Skeleton variant="text" width="60%" height={20} className="mb-2" />
          <Skeleton variant="text" width="40%" height={16} />
        </div>
      </div>
      <Skeleton variant="text" width="100%" height={16} className="mb-2" />
      <Skeleton variant="text" width="80%" height={16} className="mb-4" />
      <div className="flex justify-between">
        <Skeleton variant="text" width={80} height={14} />
        <Skeleton variant="text" width={60} height={14} />
      </div>
    </div>
  );
}

/**
 * SkeletonInput 组件 - 输入框占位符
 */
export function SkeletonInput() {
  return (
    <div className="w-full">
      <Skeleton variant="text" width={60} height={16} className="mb-2" />
      <Skeleton variant="rectangular" width="100%" height={48} />
    </div>
  );
}
