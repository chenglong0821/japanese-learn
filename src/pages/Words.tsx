import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { words, wordsByLevel } from '../data/words';
import type { Word, WordRecord } from '../types';
import './Words.css';

type StudyMode = 'learning' | 'reviewing';

export default function Words() {
  const { state, updateWordRecord, addStudyRecord } = useApp();
  const [mode, setMode] = useState<StudyMode>('learning');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<string>('N5');
  const [studyWords, setStudyWords] = useState<Word[]>([]);

  // 初始化学习单词
  useEffect(() => {
    const levelWords = wordsByLevel[selectedLevel] || words;
    // 排除已经掌握的单词
    const availableWords = levelWords.filter(w => {
      const record = state.wordRecords[w.id];
      return !record || record.status !== 'mastered';
    });
    setStudyWords(availableWords.slice(0, state.settings.dailyWordGoal));
  }, [selectedLevel, state.settings.dailyWordGoal, state.wordRecords]);

  // 复习单词
  const reviewWords = Object.entries(state.wordRecords)
    .filter(([_, record]) => {
      const nextReview = new Date(record.nextReview);
      return nextReview <= new Date() && record.status !== 'mastered';
    })
    .map(([wordId, _]) => words.find(w => w.id === wordId))
    .filter(Boolean) as Word[];

  const currentWord = mode === 'learning'
    ? studyWords[currentIndex]
    : reviewWords[currentIndex];

  const handleAnswer = useCallback((quality: number) => {
    if (!currentWord) return;

    const existingRecord = state.wordRecords[currentWord.id];
    const record: WordRecord = existingRecord || {
      wordId: currentWord.id,
      nextReview: new Date().toISOString(),
      interval: 1,
      easeFactor: 2.5,
      reviewCount: 0,
      status: 'learning',
      lastReview: null,
    };

    // SM-2算法简化版
    let newInterval = record.interval;
    let newEaseFactor = record.easeFactor;
    let newStatus = record.status;

    if (quality >= 3) {
      // 正确
      newInterval = Math.ceil(record.interval * record.easeFactor);
      newEaseFactor = Math.max(1.3, record.easeFactor + 0.1);
      if (newInterval > 21) {
        newStatus = 'mastered';
      }
    } else {
      // 错误
      newInterval = 1;
      newEaseFactor = Math.max(1.3, record.easeFactor - 0.2);
      newStatus = 'learning';
    }

    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + newInterval);

    updateWordRecord({
      ...record,
      interval: newInterval,
      easeFactor: newEaseFactor,
      status: newStatus,
      nextReview: nextReview.toISOString(),
      reviewCount: record.reviewCount + 1,
      lastReview: new Date().toISOString(),
    });

    // 记录学习
    const today = new Date().toISOString().split('T')[0];
    const existingRecord2 = state.studyRecords.find(r => r.date === today);
    addStudyRecord({
      date: today,
      totalTime: existingRecord2 ? existingRecord2.totalTime + 1 : 1,
      wordsStudied: quality >= 3 ? 1 : 0,
      wordsReviewed: 1,
      grammarLearned: existingRecord2?.grammarLearned || 0,
      listeningTime: existingRecord2?.listeningTime || 0,
      speakingTime: existingRecord2?.speakingTime || 0,
      lessonsCompleted: existingRecord2?.lessonsCompleted || 0,
    });

    // 下一题
    setShowAnswer(false);
    if (mode === 'learning') {
      if (currentIndex < studyWords.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setCurrentIndex(0);
      }
    } else {
      if (currentIndex < reviewWords.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setCurrentIndex(0);
      }
    }
  }, [currentWord, state.wordRecords, state.studyRecords, mode, currentIndex, studyWords.length, reviewWords.length, updateWordRecord, addStudyRecord]);

  const learnedCount = Object.keys(state.wordRecords).length;
  const masteredCount = Object.values(state.wordRecords).filter(r => r.status === 'mastered').length;

  return (
    <div className="words-page fade-in">
      <header className="page-header">
        <h1>背单词</h1>
        <p className="subtitle">
          已学习 {learnedCount} 词 · 掌握 {masteredCount} 词
        </p>
      </header>

      {/* 标签切换 */}
      <div className="mode-tabs">
        <button
          className={`tab ${mode === 'learning' ? 'active' : ''}`}
          onClick={() => { setMode('learning'); setCurrentIndex(0); setShowAnswer(false); }}
        >
          学习新词
          <span className="tab-badge">{studyWords.length}</span>
        </button>
        <button
          className={`tab ${mode === 'reviewing' ? 'active' : ''}`}
          onClick={() => { setMode('reviewing'); setCurrentIndex(0); setShowAnswer(false); }}
        >
          复习
          <span className="tab-badge review">{reviewWords.length}</span>
        </button>
      </div>

      {/* 级别选择 */}
      <div className="level-selector">
        <span className="level-label">选择级别：</span>
        {['N5', 'N4', 'N3', 'N2'].map(level => (
          <button
            key={level}
            className={`level-btn ${selectedLevel === level ? 'active' : ''}`}
            onClick={() => setSelectedLevel(level)}
          >
            {level}
          </button>
        ))}
      </div>

      {/* 学习卡片 */}
      {currentWord ? (
        <div className="study-card">
          <div className="word-display">
            <div className="word-kana jp-text">{currentWord.kana}</div>
            {currentWord.kanji && (
              <div className="word-kanji jp-text">{currentWord.kanji}</div>
            )}
            <div className="word-pos">{currentWord.partOfSpeech}</div>
          </div>

          {showAnswer ? (
            <div className="word-answer">
              <div className="word-meaning">{currentWord.meaning}</div>
              <div className="word-example">
                <p className="jp-text">{currentWord.example}</p>
                <p className="example-meaning">{currentWord.exampleMeaning}</p>
              </div>

              <div className="answer-buttons">
                <button
                  className="btn btn-answer hard"
                  onClick={() => handleAnswer(1)}
                >
                  不认识
                </button>
                <button
                  className="btn btn-answer medium"
                  onClick={() => handleAnswer(3)}
                >
                  认识
                </button>
                <button
                  className="btn btn-answer easy"
                  onClick={() => handleAnswer(5)}
                >
                  很简单
                </button>
              </div>
            </div>
          ) : (
            <button
              className="btn btn-primary show-answer"
              onClick={() => setShowAnswer(true)}
            >
              显示答案
            </button>
          )}

          <div className="progress-info">
            {mode === 'learning' ? (
              <span>{currentIndex + 1} / {studyWords.length}</span>
            ) : (
              <span>复习 {currentIndex + 1} / {reviewWords.length}</span>
            )}
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">🎉</div>
          <h3>太棒了！</h3>
          <p>{mode === 'learning' ? '今日学习任务已完成' : '没有待复习的单词'}</p>
        </div>
      )}

      {/* 统计信息 */}
      <div className="words-stats">
        <div className="stat-item">
          <span className="stat-label">N5词汇</span>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${(Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N5')).length / wordsByLevel.N5.length) * 100}%`
              }}
            />
          </div>
          <span className="stat-count">
            {Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N5')).length} / {wordsByLevel.N5.length}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">N4词汇</span>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${(Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N4')).length / (wordsByLevel.N4.length || 1)) * 100}%`
              }}
            />
          </div>
          <span className="stat-count">
            {Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N4')).length} / {wordsByLevel.N4.length}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">N3词汇</span>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${(Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N3')).length / (wordsByLevel.N3.length || 1)) * 100}%`
              }}
            />
          </div>
          <span className="stat-count">
            {Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N3')).length} / {wordsByLevel.N3.length}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">N2词汇</span>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${(Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N2')).length / (wordsByLevel.N2.length || 1)) * 100}%`
              }}
            />
          </div>
          <span className="stat-count">
            {Object.keys(state.wordRecords).filter(id => words.find(w => w.id === id && w.level === 'N2')).length} / {wordsByLevel.N2.length}
          </span>
        </div>
      </div>
    </div>
  );
}
