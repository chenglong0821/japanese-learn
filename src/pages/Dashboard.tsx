import { useApp } from '../context/AppContext';
import { lessons } from '../data/lessons';
import { words } from '../data/words';
import { grammarPoints } from '../data/grammar';
import './Dashboard.css';

export default function Dashboard() {
  const { state } = useApp();

  // 计算进度
  const totalLessons = lessons.length;
  const completedLessons = state.currentLesson;
  const lessonProgress = Math.round((completedLessons / totalLessons) * 100);

  // 单词统计
  const totalWords = words.length;
  const learnedWords = Object.keys(state.wordRecords).length;
  const wordProgress = Math.round((learnedWords / totalWords) * 100);

  // 语法统计
  const totalGrammar = grammarPoints.length;
  const learnedGrammar = state.grammarProgress.length;
  const grammarProgress = Math.round((learnedGrammar / totalGrammar) * 100);

  // N2目标进度（综合）
  const overallProgress = Math.round((lessonProgress + wordProgress + grammarProgress) / 3);

  // 距离目标日期
  const goalDate = new Date(state.settings.goalDate);
  const startDate = new Date(state.settings.startDate);
  const now = new Date();
  const totalDays = Math.ceil((goalDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const passedDays = Math.ceil((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const remainingDays = Math.max(0, totalDays - passedDays);

  // 本周学习时间
  const weekStart = new Date(now);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekMinutes = state.studyRecords
    .filter(r => new Date(r.date) >= weekStart)
    .reduce((sum, r) => sum + r.totalTime, 0);

  return (
    <div className="dashboard fade-in">
      <header className="dashboard-header">
        <h1>欢迎回来！</h1>
        <p className="subtitle">距离N2目标还有 <strong>{remainingDays}</strong> 天</p>
      </header>

      {/* 总体进度 */}
      <section className="progress-section">
        <div className="progress-card overall-progress">
          <div className="progress-ring">
            <svg viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#E8E8E8"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${overallProgress * 2.83} 283`}
                transform="rotate(-90 50 50)"
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E74C3C" />
                  <stop offset="100%" stopColor="#F39C12" />
                </linearGradient>
              </defs>
            </svg>
            <div className="progress-text">
              <span className="progress-percent">{overallProgress}%</span>
              <span className="progress-label">N2目标</span>
            </div>
          </div>
          <div className="progress-info">
            <h3>整体学习进度</h3>
            <p>已学习 {passedDays} 天，还剩 {remainingDays} 天</p>
          </div>
        </div>
      </section>

      {/* 今日任务 */}
      <section className="today-section">
        <h2>今日任务</h2>
        <div className="today-cards">
          <div className="task-card">
            <div className="task-icon">📖</div>
            <div className="task-info">
              <h4>课程学习</h4>
              <p>第 {state.currentLesson} 课</p>
            </div>
            <div className="task-progress">
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${lessonProgress}%` }}></div>
              </div>
              <span>{lessonProgress}%</span>
            </div>
          </div>

          <div className="task-card">
            <div className="task-icon">📚</div>
            <div className="task-info">
              <h4>背单词</h4>
              <p>今日目标: {state.settings.dailyWordGoal} 个</p>
            </div>
            <div className="task-progress">
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${wordProgress}%` }}></div>
              </div>
              <span>{learnedWords}/{totalWords}</span>
            </div>
          </div>

          <div className="task-card">
            <div className="task-icon">✏️</div>
            <div className="task-info">
              <h4>语法学习</h4>
              <p>今日目标: {state.settings.dailyGrammarGoal} 个</p>
            </div>
            <div className="task-progress">
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${grammarProgress}%` }}></div>
              </div>
              <span>{learnedGrammar}/{totalGrammar}</span>
            </div>
          </div>

          <div className="task-card">
            <div className="task-icon">🎧</div>
            <div className="task-info">
              <h4>听力训练</h4>
              <p>今日目标: 15 分钟</p>
            </div>
            <div className="task-progress">
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: '0%' }}></div>
              </div>
              <span>0/15</span>
            </div>
          </div>
        </div>
      </section>

      {/* 统计卡片 */}
      <section className="stats-section">
        <h2>本周统计</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">⏱️</span>
            <div className="stat-content">
              <span className="stat-value">{weekMinutes}</span>
              <span className="stat-label">分钟学习</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📖</span>
            <div className="stat-content">
              <span className="stat-value">{completedLessons}/{totalLessons}</span>
              <span className="stat-label">课程进度</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📚</span>
            <div className="stat-content">
              <span className="stat-value">{learnedWords}</span>
              <span className="stat-label">掌握单词</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">✏️</span>
            <div className="stat-content">
              <span className="stat-value">{learnedGrammar}</span>
              <span className="stat-label">语法点</span>
            </div>
          </div>
        </div>
      </section>

      {/* 快速开始 */}
      <section className="quick-start">
        <h2>快速开始</h2>
        <div className="quick-buttons">
          <a href="/words" className="quick-btn">
            <span>📚</span>
            开始背单词
          </a>
          <a href="/grammar" className="quick-btn">
            <span>✏️</span>
            学习语法
          </a>
          <a href="/listening" className="quick-btn">
            <span>🎧</span>
            听力练习
          </a>
          <a href="/speaking" className="quick-btn">
            <span>🎤</span>
            口语练习
          </a>
        </div>
      </section>
    </div>
  );
}
