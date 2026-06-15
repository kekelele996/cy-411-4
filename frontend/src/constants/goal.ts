export enum GoalStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  COMPLETED = 'completed',
  EXPIRED = 'expired'
}

export const GOAL_STATUS_LABELS: Record<GoalStatus, string> = {
  [GoalStatus.PENDING]: '待开始',
  [GoalStatus.ACTIVE]: '进行中',
  [GoalStatus.COMPLETED]: '已完成',
  [GoalStatus.EXPIRED]: '已到期'
};

export const GOAL_STATUS_COLORS: Record<GoalStatus, string> = {
  [GoalStatus.PENDING]: 'default',
  [GoalStatus.ACTIVE]: 'processing',
  [GoalStatus.COMPLETED]: 'success',
  [GoalStatus.EXPIRED]: 'error'
};

export const GOAL_WARNING_THRESHOLD = 90;
export const GOAL_OVERDRAW_THRESHOLD = 100;

export enum GoalWarningLevel {
  NORMAL = 'normal',
  WARNING = 'warning',
  OVERDRAW = 'overdraw'
}

export const GOAL_WARNING_LABELS: Record<GoalWarningLevel, string> = {
  [GoalWarningLevel.NORMAL]: '正常',
  [GoalWarningLevel.WARNING]: '接近上限',
  [GoalWarningLevel.OVERDRAW]: '已超支'
};

