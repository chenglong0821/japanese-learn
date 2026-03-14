import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import './Settings.css';

export default function Settings() {
  const { state, updateSettings, generateDailyPlans } = useApp();
  const [settings, setSettings] = useState(state.settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(state.settings);
  }, [state.settings]);

  const handleSave = () => {
    updateSettings(settings);
    if (settings.goalDate !== state.settings.goalDate ||
        settings.dailyStudyTime !== state.settings.dailyStudyTime) {
      generateDailyPlans();
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `japanese-learn-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          if (data.settings && data.studyRecords) {
            updateSettings(data.settings);
            alert('数据导入成功！');
          }
        } catch {
          alert('文件格式不正确');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleReset = () => {
    if (confirm('确定要重置所有学习数据吗？此操作不可恢复！')) {
      localStorage.removeItem('japanese-learn-data');
      window.location.reload();
    }
  };

  // 计算预计完成时间
  const calculateCompletionDate = () => {
    const dailyHours = settings.dailyStudyTime / 60;
    const totalHours = 800; // N2约需800小时
    const daysNeeded = Math.ceil(totalHours / dailyHours);
    const completionDate = new Date();
    completionDate.setDate(completionDate.getDate() + daysNeeded);
    return completionDate.toLocaleDateString('zh-CN');
  };

  return (
    <div className="settings-page fade-in">
      <header className="page-header">
        <h1>设置</h1>
        <p className="subtitle">自定义你的学习计划</p>
      </header>

      {/* 学习目标 */}
      <section className="settings-section">
        <h2>学习目标</h2>
        <div className="settings-card">
          <div className="setting-item">
            <label htmlFor="goalDate">目标日期</label>
            <p className="setting-desc">你希望什么时候达到N2水平？</p>
            <input
              type="date"
              id="goalDate"
              className="input"
              value={settings.goalDate}
              onChange={(e) => setSettings({ ...settings, goalDate: e.target.value })}
            />
          </div>

          <div className="setting-item">
            <label htmlFor="dailyStudyTime">每日学习时间</label>
            <p className="setting-desc">你每天可以投入多少时间学习？（分钟）</p>
            <select
              id="dailyStudyTime"
              className="input"
              value={settings.dailyStudyTime}
              onChange={(e) => setSettings({ ...settings, dailyStudyTime: parseInt(e.target.value) })}
            >
              <option value={60}>1小时</option>
              <option value={90}>1.5小时</option>
              <option value={120}>2小时</option>
              <option value={150}>2.5小时</option>
              <option value={180}>3小时</option>
              <option value={240}>4小时</option>
              <option value={300}>5小时</option>
            </select>
            <p className="setting-hint">
              预计完成日期：{calculateCompletionDate()}
            </p>
          </div>

          <div className="setting-item">
            <label htmlFor="startDate">开始日期</label>
            <p className="setting-desc">你从什么时候开始学习？</p>
            <input
              type="date"
              id="startDate"
              className="input"
              value={settings.startDate}
              onChange={(e) => setSettings({ ...settings, startDate: e.target.value })}
            />
          </div>
        </div>
      </section>

      {/* 每日目标 */}
      <section className="settings-section">
        <h2>每日目标</h2>
        <div className="settings-card">
          <div className="setting-item">
            <label htmlFor="dailyWordGoal">每日新单词</label>
            <p className="setting-desc">每天学习多少个新单词？</p>
            <select
              id="dailyWordGoal"
              className="input"
              value={settings.dailyWordGoal}
              onChange={(e) => setSettings({ ...settings, dailyWordGoal: parseInt(e.target.value) })}
            >
              <option value={5}>5个</option>
              <option value={10}>10个</option>
              <option value={15}>15个</option>
              <option value={20}>20个</option>
              <option value={30}>30个</option>
            </select>
          </div>

          <div className="setting-item">
            <label htmlFor="dailyGrammarGoal">每日语法点</label>
            <p className="setting-desc">每天学习多少个语法点？</p>
            <select
              id="dailyGrammarGoal"
              className="input"
              value={settings.dailyGrammarGoal}
              onChange={(e) => setSettings({ ...settings, dailyGrammarGoal: parseInt(e.target.value) })}
            >
              <option value={1}>1个</option>
              <option value={2}>2个</option>
              <option value={3}>3个</option>
              <option value={5}>5个</option>
            </select>
          </div>
        </div>
      </section>

      {/* 其他设置 */}
      <section className="settings-section">
        <h2>其他设置</h2>
        <div className="settings-card">
          <div className="setting-item">
            <label>主题</label>
            <div className="theme-selector">
              <button
                className={`theme-btn ${settings.theme === 'light' ? 'active' : ''}`}
                onClick={() => setSettings({ ...settings, theme: 'light' })}
              >
                ☀️ 浅色
              </button>
              <button
                className={`theme-btn ${settings.theme === 'dark' ? 'active' : ''}`}
                onClick={() => setSettings({ ...settings, theme: 'dark' })}
              >
                🌙 深色
              </button>
            </div>
          </div>

          <div className="setting-item">
            <label>学习提醒</label>
            <p className="setting-desc">开启每日学习提醒</p>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </section>

      {/* 数据管理 */}
      <section className="settings-section">
        <h2>数据管理</h2>
        <div className="settings-card">
          <div className="data-actions">
            <button className="btn btn-secondary" onClick={handleExport}>
              📤 导出数据
            </button>
            <label className="btn btn-secondary import-btn">
              📥 导入数据
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                style={{ display: 'none' }}
              />
            </label>
            <button className="btn btn-danger" onClick={handleReset}>
              🗑️ 重置数据
            </button>
          </div>
        </div>
      </section>

      {/* 保存按钮 */}
      <div className="save-section">
        <button className="btn btn-primary save-btn" onClick={handleSave}>
          {saved ? '✓ 保存成功' : '保存设置'}
        </button>
      </div>

      {/* 关于 */}
      <section className="about-section">
        <h2>关于</h2>
        <div className="about-card">
          <h3>日本語N2学習助手</h3>
          <p>版本 1.0.0</p>
          <p>帮助你一年内从零基础达到日语N2水平</p>
          <p className="about-note">
            学习资源：B站【圆圆的日语教室】新标日语初级课程
          </p>
        </div>
      </section>
    </div>
  );
}
