import { Card, Progress, Space, Tag, Typography } from 'antd';
import { GoalStatus, GOAL_STATUS_COLORS, GoalWarningLevel, GOAL_WARNING_LABELS } from '../../constants/goal';
import { Goal } from '../../types/entities';
import { formatCarbon, formatDate, formatGoalStatus } from '../../utils/formatters';

export function GoalProgressCard({ goal }: { goal: Goal }) {
  const progress = Number(goal.progress || 0);
  const warningLevel = goal.warningLevel || GoalWarningLevel.NORMAL;

  const getCardClass = () => {
    if (warningLevel === GoalWarningLevel.OVERDRAW) return 'goal-card goal-card-overdraw';
    if (warningLevel === GoalWarningLevel.WARNING) return 'goal-card goal-card-warning';
    return 'goal-card';
  };

  const getProgressColor = () => {
    if (warningLevel === GoalWarningLevel.OVERDRAW) return '#c84f31';
    if (warningLevel === GoalWarningLevel.WARNING) return '#d48806';
    return '#2f7d59';
  };

  const getWarningTag = () => {
    if (warningLevel === GoalWarningLevel.OVERDRAW) {
      return <Tag color="error">{GOAL_WARNING_LABELS[warningLevel]}</Tag>;
    }
    if (warningLevel === GoalWarningLevel.WARNING) {
      return <Tag color="warning">{GOAL_WARNING_LABELS[warningLevel]}</Tag>;
    }
    return null;
  };

  return (
    <Card className={getCardClass()} size="small">
      <Space direction="vertical" size={8} style={{ width: '100%' }}>
        <Space align="start" style={{ width: '100%', justifyContent: 'space-between' }}>
          <div>
            <Typography.Text strong>{goal.title}</Typography.Text>
            <div className="muted">{formatDate(goal.startDate)} - {formatDate(goal.endDate)}</div>
          </div>
          <Space direction="vertical" size={4} style={{ alignItems: 'flex-end' }}>
            <Tag color={GOAL_STATUS_COLORS[goal.status || GoalStatus.ACTIVE]}>{formatGoalStatus(goal.status)}</Tag>
            {getWarningTag()}
          </Space>
        </Space>
        <Progress percent={progress} strokeColor={getProgressColor()} />
        <div className="split-line">
          <span>{formatCarbon(goal.currentValue || 0)}</span>
          <span>目标 {formatCarbon(goal.targetValue)}</span>
        </div>
      </Space>
    </Card>
  );
}

