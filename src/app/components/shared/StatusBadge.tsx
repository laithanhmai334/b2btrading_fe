import { theme, ProcessStatusType, StatusKey } from '../../theme';

interface StatusBadgeProps<T extends ProcessStatusType> {
  type: T;
  status: StatusKey<T>;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge<T extends ProcessStatusType>({ type, status, size = 'md' }: StatusBadgeProps<T>) {
  const statusConfig = theme.processStatus[type][status as keyof typeof theme.processStatus[typeof type]];

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${sizeClasses[size]}`}
      style={{
        backgroundColor: `${statusConfig.color}15`,
        color: statusConfig.color,
        border: `1px solid ${statusConfig.color}40`,
      }}
    >
      {statusConfig.label}
    </span>
  );
}
