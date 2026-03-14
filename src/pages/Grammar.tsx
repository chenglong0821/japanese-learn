import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { grammarPoints, grammarByLevel } from '../data/grammar';
import type { GrammarPoint } from '../types';
import './Grammar.css';

export default function Grammar() {
  const { state, dispatch, addStudyRecord } = useApp();
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [currentGrammar, setCurrentGrammar] = useState<GrammarPoint | null>(null);

  const filteredGrammar = selectedLevel === 'all'
    ? grammarPoints
    : grammarByLevel[selectedLevel] || [];

  const handleGrammarClick = (grammar: GrammarPoint) => {
    setCurrentGrammar(grammar);
    // 记录学习
    if (!state.grammarProgress.includes(grammar.id)) {
      dispatch({ type: 'ADD_GRAMMAR_PROGRESS', payload: grammar.id });
      const today = new Date().toISOString().split('T')[0];
      const existingRecord = state.studyRecords.find(r => r.date === today);
      addStudyRecord({
        date: today,
        totalTime: existingRecord ? existingRecord.totalTime + 5 : 5,
        wordsStudied: existingRecord?.wordsStudied || 0,
        wordsReviewed: existingRecord?.wordsReviewed || 0,
        grammarLearned: (existingRecord?.grammarLearned || 0) + 1,
        listeningTime: existingRecord?.listeningTime || 0,
        speakingTime: existingRecord?.speakingTime || 0,
        lessonsCompleted: existingRecord?.lessonsCompleted || 0,
      });
    }
  };

  return (
    <div className="grammar-page fade-in">
      <header className="page-header">
        <h1>语法学习</h1>
        <p className="subtitle">
          已学习 {state.grammarProgress.length} / {grammarPoints.length} 个语法点
        </p>
      </header>

      {/* 级别筛选 */}
      <div className="level-filter">
        <button
          className={`filter-btn ${selectedLevel === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedLevel('all')}
        >
          全部
        </button>
        {['N5', 'N4', 'N3', 'N2'].map(level => (
          <button
            key={level}
            className={`filter-btn ${selectedLevel === level ? 'active' : ''}`}
            onClick={() => setSelectedLevel(level)}
          >
            {level}
            <span className="filter-count">
              ({grammarByLevel[level]?.length || 0})
            </span>
          </button>
        ))}
      </div>

      <div className="grammar-content">
        {/* 语法列表 */}
        <div className="grammar-list">
          {filteredGrammar.map(grammar => (
            <div
              key={grammar.id}
              className={`grammar-item ${currentGrammar?.id === grammar.id ? 'active' : ''} ${state.grammarProgress.includes(grammar.id) ? 'learned' : ''}`}
              onClick={() => handleGrammarClick(grammar)}
            >
              <div className="grammar-item-header">
                <span className={`level-tag level-${grammar.level.toLowerCase()}`}>
                  {grammar.level}
                </span>
                {grammar.lesson && (
                  <span className="lesson-tag">第{grammar.lesson}课</span>
                )}
              </div>
              <h4 className="grammar-title">{grammar.title}</h4>
              <p className="grammar-form">{grammar.form}</p>
              <p className="grammar-meaning">{grammar.meaning}</p>
              {state.grammarProgress.includes(grammar.id) && (
                <span className="learned-badge">已学习</span>
              )}
            </div>
          ))}
        </div>

        {/* 语法详情 */}
        {currentGrammar && (
          <div className="grammar-detail">
            <div className="detail-header">
              <span className={`level-tag level-${currentGrammar.level.toLowerCase()}`}>
                {currentGrammar.level}
              </span>
              {currentGrammar.lesson && (
                <span className="lesson-tag">第{currentGrammar.lesson}课</span>
              )}
            </div>

            <h2 className="detail-title">{currentGrammar.title}</h2>

            <div className="detail-section">
              <h3>变形</h3>
              <p className="detail-form">{currentGrammar.form}</p>
            </div>

            <div className="detail-section">
              <h3>含义</h3>
              <p>{currentGrammar.meaning}</p>
            </div>

            <div className="detail-section">
              <h3>用法</h3>
              <p>{currentGrammar.usage}</p>
            </div>

            <div className="detail-section">
              <h3>例句</h3>
              <div className="examples">
                {currentGrammar.examples.map((ex, index) => (
                  <div key={index} className="example-item">
                    <p className="example-jp jp-text">{ex.japanese}</p>
                    <p className="example-cn">{ex.meaning}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              className="btn btn-secondary"
              onClick={() => setCurrentGrammar(null)}
            >
              关闭
            </button>
          </div>
        )}
      </div>

      {/* 语法统计 */}
      <div className="grammar-stats">
        <h3>级别进度</h3>
        <div className="stats-row">
          {['N5', 'N4', 'N3', 'N2'].map(level => {
            const total = grammarByLevel[level]?.length || 0;
            const learned = state.grammarProgress.filter(id =>
              grammarPoints.find(g => g.id === id && g.level === level)
            ).length;
            const percent = total > 0 ? Math.round((learned / total) * 100) : 0;

            return (
              <div key={level} className="stat-box">
                <div className="stat-header">
                  <span>{level}</span>
                  <span>{learned}/{total}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
