import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import './Listening.css';

interface ListeningItem {
  id: string;
  title: string;
  titleJP: string;
  level: string;
  duration: number;
  transcript: string;
  transcriptCN: string;
  questions?: {
    question: string;
    options: string[];
    answer: number;
  }[];
}

const listeningMaterials: ListeningItem[] = [
  {
    id: 'l001',
    title: '自我介绍',
    titleJP: '自己紹介',
    level: 'N5',
    duration: 180,
    transcript: '大家好，我叫田中，是日本大学的学生。我学习中文已经两年了。',
    transcriptCN: '大家好，我叫田中，是日本大学的学生。我学习中文已经两年了。',
  },
  {
    id: 'l002',
    title: '日常对话',
    titleJP: '日常会話',
    level: 'N5',
    duration: 240,
    transcript: '甲：今天的天气真好啊。乙：是啊，我们去公园吧。甲：好的，走吧。',
    transcriptCN: '甲：今天的天气真好啊。乙：是啊，我们去公园吧。甲：好的，走吧。',
  },
  {
    id: 'l003',
    title: '问路',
    titleJP: '道順を聞く',
    level: 'N5',
    duration: 300,
    transcript: '对不起，请问车站怎么走？一直往前走，在第二个路口左转就到了。',
    transcriptCN: '对不起，请问车站怎么走？一直往前走，在第二个路口左转就到了。',
  },
  {
    id: 'l004',
    title: '餐厅点餐',
    titleJP: 'レストラン',
    level: 'N4',
    duration: 360,
    transcript: '欢迎光临，请问几位？两位。请坐这边。这是菜单。',
    transcriptCN: '欢迎光临，请问几位？两位。请坐这边。这是菜单。',
  },
  {
    id: 'l005',
    title: '电话对话',
    titleJP: '電話',
    level: 'N4',
    duration: 300,
    transcript: '喂，我是田中。啊，田中，你好。我是山本。明天一起吃饭怎么样？',
    transcriptCN: '喂，我是田中。啊，田中，你好。我是山本。明天一起吃饭怎么样？',
  },
  {
    id: 'l006',
    title: '谈论天气',
    titleJP: '天気の話',
    level: 'N3',
    duration: 420,
    transcript: '今天的天气预报说会下大雨。真的吗？那我们改天去吧。',
    transcriptCN: '今天的天气预报说会下大雨。真的吗？那我们改天去吧。',
  },
];

export default function Listening() {
  const { state, addStudyRecord } = useApp();
  const [selectedItem, setSelectedItem] = useState<ListeningItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  // 模拟播放进度
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying && selectedItem) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= selectedItem.duration) {
            setIsPlaying(false);
            // 记录学习
            const today = new Date().toISOString().split('T')[0];
            const minutes = Math.ceil(selectedItem.duration / 60);
            const existingRecord = state.studyRecords.find(r => r.date === today);
            addStudyRecord({
              date: today,
              totalTime: existingRecord ? existingRecord.totalTime + minutes : minutes,
              wordsStudied: existingRecord?.wordsStudied || 0,
              wordsReviewed: existingRecord?.wordsReviewed || 0,
              grammarLearned: existingRecord?.grammarLearned || 0,
              listeningTime: (existingRecord?.listeningTime || 0) + minutes,
              speakingTime: existingRecord?.speakingTime || 0,
              lessonsCompleted: existingRecord?.lessonsCompleted || 0,
            });
            return selectedItem.duration;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedItem, playbackSpeed, state.studyRecords, addStudyRecord]);

  const handlePlay = () => {
    if (selectedItem) {
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseInt(e.target.value);
    setCurrentTime(time);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const completedCount = state.listeningProgress.length;

  return (
    <div className="listening-page fade-in">
      <header className="page-header">
        <h1>听力训练</h1>
        <p className="subtitle">已完成 {completedCount} 个听力材料</p>
      </header>

      <div className="listening-content">
        {/* 听力列表 */}
        <div className="listening-list">
          {listeningMaterials.map(item => (
            <div
              key={item.id}
              className={`listening-item ${selectedItem?.id === item.id ? 'active' : ''} ${state.listeningProgress.includes(item.id) ? 'completed' : ''}`}
              onClick={() => {
                setSelectedItem(item);
                setCurrentTime(0);
                setIsPlaying(false);
                setShowTranscript(false);
              }}
            >
              <div className="item-icon">🎧</div>
              <div className="item-info">
                <h4>{item.title}</h4>
                <p className="item-meta">
                  <span className={`level level-${item.level.toLowerCase()}`}>{item.level}</span>
                  <span>{formatTime(item.duration)}</span>
                </p>
              </div>
              {state.listeningProgress.includes(item.id) && (
                <span className="completed-icon">✓</span>
              )}
            </div>
          ))}
        </div>

        {/* 播放界面 */}
        <div className="player-section">
          {selectedItem ? (
            <div className="player-card">
              <h2 className="player-title">{selectedItem.title}</h2>
              <p className="player-title-jp">{selectedItem.titleJP}</p>

              <div className="player-controls">
                <button
                  className="play-btn"
                  onClick={handlePlay}
                >
                  {isPlaying ? '⏸️' : '▶️'}
                </button>
              </div>

              <div className="progress-section">
                <input
                  type="range"
                  min="0"
                  max={selectedItem.duration}
                  value={currentTime}
                  onChange={handleSeek}
                  className="seek-bar"
                />
                <div className="time-display">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(selectedItem.duration)}</span>
                </div>
              </div>

              <div className="speed-control">
                <span>播放速度：</span>
                {[0.5, 0.75, 1, 1.25, 1.5].map(speed => (
                  <button
                    key={speed}
                    className={`speed-btn ${playbackSpeed === speed ? 'active' : ''}`}
                    onClick={() => setPlaybackSpeed(speed)}
                  >
                    {speed}x
                  </button>
                ))}
              </div>

              <button
                className="btn btn-secondary transcript-btn"
                onClick={() => setShowTranscript(!showTranscript)}
              >
                {showTranscript ? '隐藏原文' : '显示原文'}
              </button>

              {showTranscript && (
                <div className="transcript">
                  <div className="transcript-jp">
                    <h4>日语原文</h4>
                    <p className="jp-text">{selectedItem.transcript}</p>
                  </div>
                  <div className="transcript-cn">
                    <h4>中文翻译</h4>
                    <p>{selectedItem.transcriptCN}</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="no-selection">
              <div className="no-selection-icon">🎧</div>
              <h3>选择听力材料</h3>
              <p>请从左侧选择一个听力材料开始练习</p>
            </div>
          )}
        </div>
      </div>

      {/* 听力技巧 */}
      <section className="listening-tips">
        <h2>听力技巧</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">👂</span>
            <h4>多听多练</h4>
            <p>每天至少听30分钟的日语，培养语感</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">📝</span>
            <h4>听写练习</h4>
            <p>尝试写下听到的内容，对照原文检查</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🔄</span>
            <h4>重复听</h4>
            <p>同一材料反复听，直到完全理解</p>
          </div>
        </div>
      </section>
    </div>
  );
}
