import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { lessons } from '../data/lessons';
import './Plan.css';

export default function Plan() {
  const { state, dispatch, generateDailyPlans } = useApp();
  const [today] = useState(new Date().toISOString().split('T')[0]);

  // 生成学习计划
  useEffect(() => {
    if (state.dailyPlans.length === 0) {
      generateDailyPlans();
    }
  }, [state.dailyPlans.length, generateDailyPlans]);

  const todayPlan = state.dailyPlans.find(p => p.date === today);
  const upcomingPlans = state.dailyPlans
    .filter(p => p.date > today)
    .slice(0, 7);

  const handleLessonComplete = () => {
    if (state.currentLesson < lessons.length) {
      dispatch({ type: 'SET_CURRENT_LESSON', payload: state.currentLesson + 1 });
    }
  };

  const currentLesson = lessons[state.currentLesson - 1];

  // 计算整体进度
  const totalDays = state.dailyPlans.length;
  const completedDays = state.dailyPlans.filter(p => p.completed).length;
  const progressPercent = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

  return (
    <div className="plan-page fade-in">
      <header className="page-header">
        <h1>学习计划</h1>
        <p className="subtitle">
          目标日期：{new Date(state.settings.goalDate).toLocaleDateString('zh-CN')}
        </p>
      </header>

      {/* 总体进度 */}
      <section className="plan-overview">
        <div className="overview-card">
          <h3>计划进度</h3>
          <div className="progress-bar large">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p>{completedDays} / {totalDays} 天完成</p>
        </div>
      </section>

      {/* 今日计划 */}
      <section className="today-plan">
        <h2>今日任务</h2>
        {todayPlan ? (
          <div className="today-card">
            <div className="plan-date">
              <span className="date-day">{new Date(todayPlan.date).getDate()}</span>
              <span className="date-weekday">
                {['日', '一', '二', '三', '四', '五', '六'][new Date(todayPlan.date).getDay()]}
              </span>
            </div>
            <div className="plan-content">
              <div className="plan-section">
                <h4>📖 课程学习</h4>
                <p>第 {todayPlan.lessons.join(', ')} 课</p>
              </div>
              <div className="plan-section">
                <h4>📚 背单词</h4>
                <p>新词 {todayPlan.newWords} 个 · 复习 {todayPlan.reviewWords} 个</p>
              </div>
              <div className="plan-section">
                <h4>✏️ 语法学习</h4>
                <p>{todayPlan.newGrammar} 个语法点</p>
              </div>
              <div className="plan-section">
                <h4>🎧 听力训练</h4>
                <p>{todayPlan.listeningMinutes} 分钟</p>
              </div>
              <div className="plan-section">
                <h4>🎤 口语练习</h4>
                <p>{todayPlan.speakingMinutes} 分钟</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="no-plan">
            <p>暂无今日计划</p>
          </div>
        )}
      </section>

      {/* 当前课程 */}
      <section className="current-lesson">
        <h2>当前课程</h2>
        <div className="lesson-card">
          {currentLesson ? (
            <>
              <div className="lesson-header">
                <span className="lesson-number">第 {currentLesson.id} 课</span>
                <span className="lesson-title">{currentLesson.title}</span>
              </div>
              <p className="lesson-desc">{currentLesson.description}</p>
              <div className="lesson-meta">
                <span className="tag tag-primary">
                  {currentLesson.vocabularyCount} 词汇
                </span>
                <span className="tag tag-success">
                  {currentLesson.grammarCount} 语法
                </span>
                <span className="tag tag-warning">
                  {currentLesson.duration} 分钟
                </span>
              </div>
              <button
                className="btn btn-primary"
                onClick={handleLessonComplete}
              >
                完成本课
              </button>
            </>
          ) : (
            <p>已完成所有课程！🎉</p>
          )}
        </div>
      </section>

      {/* 课程列表 */}
      <section className="lessons-list">
        <h2>课程进度</h2>
        <div className="lessons-grid">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className={`lesson-item ${lesson.id === state.currentLesson ? 'current' : ''} ${lesson.id < state.currentLesson ? 'completed' : ''}`}
            >
              <span className="lesson-num">{lesson.id}</span>
              <span className="lesson-name">{lesson.title}</span>
              {lesson.id < state.currentLesson && (
                <span className="check-icon">✓</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 即将计划 */}
      <section className="upcoming-plans">
        <h2>接下来几天</h2>
        <div className="upcoming-list">
          {upcomingPlans.map((plan) => (
            <div key={plan.date} className="upcoming-item">
              <span className="upcoming-date">
                {new Date(plan.date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
              </span>
              <span className="upcoming-lessons">
                第 {plan.lessons.join(', ')} 课
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
