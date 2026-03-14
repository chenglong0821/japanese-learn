import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { courseVideos, getVideoUrl } from '../data/courseVideos';
import './Course.css';

export default function Course() {
  const { state, dispatch, addStudyRecord } = useApp();
  const [currentLessonId, setCurrentLessonId] = useState(state.currentLesson);
  const [currentVideoId, setCurrentVideoId] = useState<number | null>(null);

  // 获取当前课程的所有视频
  const currentVideos = courseVideos.filter(v => v.lessonId === currentLessonId);
  const currentVideo = currentVideoId
    ? courseVideos.find(v => v.id === currentVideoId)
    : currentVideos[0];

  const handleLessonSelect = (lessonId: number) => {
    setCurrentLessonId(lessonId);
    setCurrentVideoId(null);
  };

  const handleVideoSelect = (videoId: number) => {
    setCurrentVideoId(videoId);
  };

  const handleVideoComplete = () => {
    // 记录学习时间
    const today = new Date().toISOString().split('T')[0];
    const existingRecord = state.studyRecords.find(r => r.date === today);
    const duration = currentVideo?.duration || 30;
    addStudyRecord({
      date: today,
      totalTime: (existingRecord?.totalTime || 0) + duration,
      wordsStudied: existingRecord?.wordsStudied || 0,
      wordsReviewed: existingRecord?.wordsReviewed || 0,
      grammarLearned: existingRecord?.grammarLearned || 0,
      listeningTime: (existingRecord?.listeningTime || 0) + duration,
      speakingTime: existingRecord?.speakingTime || 0,
      lessonsCompleted: (existingRecord?.lessonsCompleted || 0) + 1,
    });

    // 更新当前课程进度（每次完成视频后都可以进入下一课）
    if (currentLessonId >= state.currentLesson) {
      dispatch({ type: 'SET_CURRENT_LESSON', payload: currentLessonId + 1 });
    }

    // 提示用户
    alert(`已记录学习${duration}分钟！当前进度：第${currentLessonId + 1}课`);
  };

  // 按课数分组课程列表
  const lessons = Array.from(new Set(courseVideos.filter(v => v.lessonId > 0).map(v => v.lessonId)));

  return (
    <div className="course-page fade-in">
      <header className="page-header">
        <h1>课程学习</h1>
        <p className="subtitle">B站【圆圆的日语教室】新标日语初级</p>
      </header>

      <div className="course-content">
        {/* 课程列表 */}
        <div className="course-list">
          <div className="list-header">
            <h2>课程列表</h2>
            <span className="current-lesson-badge">
              当前：第{state.currentLesson}课
            </span>
          </div>

          <div className="lesson-tabs">
            <button
              className={`tab ${currentLessonId <= 25 ? 'active' : ''}`}
              onClick={() => handleLessonSelect(Math.min(currentLessonId, 25))}
            >
              初级上册
            </button>
            <button
              className={`tab ${currentLessonId > 25 ? 'active' : ''}`}
              onClick={() => handleLessonSelect(Math.max(currentLessonId, 26))}
            >
              初级下册
            </button>
          </div>

          <div className="lessons-scroll">
            {lessons
              .filter(l => currentLessonId <= 25 ? l <= 25 : l > 25)
              .map(lessonId => (
                <div
                  key={lessonId}
                  className={`course-item ${lessonId === currentLessonId ? 'active' : ''} ${lessonId < state.currentLesson ? 'completed' : ''}`}
                  onClick={() => handleLessonSelect(lessonId)}
                >
                  <span className="lesson-num">第{lessonId}课</span>
                  {lessonId < state.currentLesson && (
                    <span className="check-icon">✓</span>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* 视频播放区域 */}
        <div className="video-section">
          {currentVideos.length > 0 ? (
            <div className="video-card">
              <div className="video-header">
                <span className="lesson-badge">第{currentLessonId}课</span>
                <h2 className="jp-text">{currentVideo?.titleJP}</h2>
                <h3>{currentVideo?.title}</h3>
                <p className="lesson-desc">{currentVideo?.description}</p>
              </div>

              {/* 视频选择标签 */}
              <div className="video-tabs">
                {currentVideos.map(video => (
                  <button
                    key={video.id}
                    className={`video-tab ${currentVideo?.id === video.id ? 'active' : ''}`}
                    onClick={() => handleVideoSelect(video.id)}
                  >
                    {video.type === 'grammar' ? '📖 语法' :
                     video.type === 'textbook' ? '📝 课文' :
                     video.type === 'words' ? '📚 单词' : '📊 复习'}
                    <span className="video-duration">{video.duration}分钟</span>
                  </button>
                ))}
              </div>

              {currentVideo && (
                <div className="video-player">
                  <div className="bilibili-embed">
                    <iframe
                      src={getVideoUrl(currentVideo.bvid, currentVideo.page)}
                      frameBorder="no"
                      allowFullScreen
                      title={currentVideo.title}
                    />
                  </div>
                  <div className="video-controls">
                    <button
                      className="btn btn-primary"
                      onClick={handleVideoComplete}
                    >
                      ✅ 完成学习
                    </button>
                  </div>
                  <p className="video-tip">
                    点击"完成学习"后，系统会自动记录学习时间
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="no-selection">
              <div className="no-selection-icon">📺</div>
              <h3>选择课程</h3>
              <p>请从左侧选择一个课程开始学习</p>
            </div>
          )}
        </div>
      </div>

      {/* 学习统计 */}
      <section className="course-stats">
        <h2>学习统计</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">📖</span>
            <div className="stat-content">
              <span className="stat-value">{state.currentLesson - 1}</span>
              <span className="stat-label">已完成课程</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📚</span>
            <div className="stat-content">
              <span className="stat-value">{48 - state.currentLesson + 1}</span>
              <span className="stat-label">剩余课程</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⏱️</span>
            <div className="stat-content">
              <span className="stat-value">
                {Math.round((state.currentLesson - 1) * 45 / 60)}h
              </span>
              <span className="stat-label">累计学习</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📊</span>
            <div className="stat-content">
              <span className="stat-value">
                {Math.round((state.currentLesson - 1) / 48 * 100)}%
              </span>
              <span className="stat-label">完成进度</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
