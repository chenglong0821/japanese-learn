import { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import './Speaking.css';

interface DialogScene {
  id: string;
  title: string;
  level: string;
  lines: {
    speaker: string;
    japanese: string;
    chinese: string;
  }[];
}

const dialogScenes: DialogScene[] = [
  {
    id: 's001',
    title: '问候',
    level: 'N5',
    lines: [
      { speaker: 'A', japanese: 'おはようございます。', chinese: '早上好。' },
      { speaker: 'B', japanese: 'おはようございます。', chinese: '早上好。' },
      { speaker: 'A', japanese: 'お元気ですか。', chinese: '你好吗？' },
      { speaker: 'B', japanese: 'はい元気です。あなたは。', chinese: '是的，我很好。你呢？' },
      { speaker: 'A', japanese: '私も元気です。', chinese: '我也很好。' },
    ],
  },
  {
    id: 's002',
    title: '自我介绍',
    level: 'N5',
    lines: [
      { speaker: 'A', japanese: 'はじめまして。', chinese: '初次见面。' },
      { speaker: 'B', japanese: 'はじめまして。', chinese: '初次见面。' },
      { speaker: 'A', japanese: '私は田中です。', chinese: '我是田中。' },
      { speaker: 'B', japanese: '私は王です。中国的出身です。', chinese: '我是王。出身于中国。' },
      { speaker: 'A', japanese: 'そうですか。どうぞよろしく。', chinese: '是这样啊。请多关照。' },
      { speaker: 'B', japanese: 'こちらこそよろしく。', chinese: '我才要请多关照。' },
    ],
  },
  {
    id: 's003',
    title: '问路',
    level: 'N5',
    lines: [
      { speaker: 'A', japanese: 'すみません。', chinese: '不好意思。' },
      { speaker: 'B', japanese: 'はい、何ですか。', chinese: '什么事？' },
      { speaker: 'A', japanese: '駅はどこですか。', chinese: '车站在哪里？' },
      { speaker: 'B', japanese: 'あの角を左に曲がってください。', chinese: '请在那个拐角左转。' },
      { speaker: 'A', japanese: 'ありがとうございます。', chinese: '谢谢。' },
    ],
  },
  {
    id: 's004',
    title: '购物',
    level: 'N4',
    lines: [
      { speaker: 'A', japanese: 'いらっしゃいませ。', chinese: '欢迎光临。' },
      { speaker: 'B', japanese: 'この金額はいくらですか。', chinese: '这个多少钱？' },
      { speaker: 'A', japanese: 'それは千五百です。', chinese: '那个1500日元。' },
      { speaker: 'B', japanese: 'これをください。', chinese: '请给我这个。' },
      { speaker: 'A', japanese: 'ありがとうございます。', chinese: '谢谢。' },
    ],
  },
  {
    id: 's005',
    title: '餐厅',
    level: 'N4',
    lines: [
      { speaker: 'A', japanese: '何名様ですか。', chinese: '几位？' },
      { speaker: 'B', japanese: '二人です。', chinese: '两位。' },
      { speaker: 'A', japanese: 'こちらへどうぞ。', chinese: '请这边走。' },
      { speaker: 'B', japanese: 'メニューをください。', chinese: '请给我菜单。' },
      { speaker: 'A', japanese: 'はい、ありがとうございます。', chinese: '好的，谢谢。' },
    ],
  },
];

export default function Speaking() {
  const { state, addStudyRecord } = useApp();
  const [selectedScene, setSelectedScene] = useState<DialogScene | null>(null);
  const [currentLine, setCurrentLine] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('无法访问麦克风，请确保已授予权限');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleNextLine = () => {
    if (selectedScene && currentLine < selectedScene.lines.length - 1) {
      setCurrentLine(currentLine + 1);
      setRecordedAudio(null);
    }
  };

  const handlePrevLine = () => {
    if (currentLine > 0) {
      setCurrentLine(currentLine - 1);
      setRecordedAudio(null);
    }
  };

  const playReference = () => {
    // 这里可以使用TTS服务朗读日文
    // 暂时显示提示
    alert('语音合成功能需要配置TTS服务');
  };

  const recordSpeakingTime = () => {
    const today = new Date().toISOString().split('T')[0];
    const existingRecord = state.studyRecords.find(r => r.date === today);
    addStudyRecord({
      date: today,
      totalTime: existingRecord ? existingRecord.totalTime + 2 : 2,
      wordsStudied: existingRecord?.wordsStudied || 0,
      wordsReviewed: existingRecord?.wordsReviewed || 0,
      grammarLearned: existingRecord?.grammarLearned || 0,
      listeningTime: existingRecord?.listeningTime || 0,
      speakingTime: (existingRecord?.speakingTime || 0) + 2,
      lessonsCompleted: existingRecord?.lessonsCompleted || 0,
    });
  };

  return (
    <div className="speaking-page fade-in">
      <header className="page-header">
        <h1>口语练习</h1>
        <p className="subtitle">跟读练习，提高日语口语</p>
      </header>

      <div className="speaking-content">
        {/* 场景选择 */}
        <div className="scenes-list">
          <h2>选择场景</h2>
          {dialogScenes.map(scene => (
            <div
              key={scene.id}
              className={`scene-item ${selectedScene?.id === scene.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedScene(scene);
                setCurrentLine(0);
                setRecordedAudio(null);
              }}
            >
              <span className="scene-icon">🎭</span>
              <div className="scene-info">
                <h4>{scene.title}</h4>
                <span className={`level level-${scene.level.toLowerCase()}`}>{scene.level}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 练习区域 */}
        <div className="practice-area">
          {selectedScene ? (
            <div className="practice-card">
              <div className="practice-header">
                <h3>{selectedScene.title}</h3>
                <span className="line-count">
                  {currentLine + 1} / {selectedScene.lines.length}
                </span>
              </div>

              <div className="progress-dots">
                {selectedScene.lines.map((_, index) => (
                  <span
                    key={index}
                    className={`dot ${index === currentLine ? 'active' : ''} ${index < currentLine ? 'completed' : ''}`}
                  />
                ))}
              </div>

              <div className="dialog-display">
                <div className="current-line">
                  <span className="speaker-badge">
                    {selectedScene.lines[currentLine].speaker}
                  </span>
                  <p className="jp-text japanese">
                    {selectedScene.lines[currentLine].japanese}
                  </p>
                  <p className="chinese">
                    {selectedScene.lines[currentLine].chinese}
                  </p>
                </div>
              </div>

              <div className="practice-controls">
                <button
                  className="btn btn-secondary"
                  onClick={handlePrevLine}
                  disabled={currentLine === 0}
                >
                  上一句
                </button>

                <button
                  className="record-btn"
                  onClick={isRecording ? stopRecording : startRecording}
                >
                  {isRecording ? '⏹️ 停止' : '🎤 录音'}
                </button>

                {recordedAudio && (
                  <audio controls src={recordedAudio} className="audio-player" />
                )}

                <button
                  className="btn btn-secondary"
                  onClick={playReference}
                >
                  🔊 播放原声
                </button>

                <button
                  className="btn btn-primary"
                  onClick={() => {
                    handleNextLine();
                    recordSpeakingTime();
                  }}
                  disabled={currentLine === selectedScene.lines.length - 1}
                >
                  下一句
                </button>
              </div>

              <div className="practice-tips">
                <h4>练习建议</h4>
                <ul>
                  <li>先听原声，注意语调</li>
                  <li>跟读时尽量模仿</li>
                  <li>录音后对比差异</li>
                  <li>重复练习直到流利</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="no-selection">
              <div className="no-selection-icon">🎤</div>
              <h3>选择练习场景</h3>
              <p>请从左侧选择一个场景开始口语练习</p>
            </div>
          )}
        </div>
      </div>

      {/* 口语技巧 */}
      <section className="speaking-tips">
        <h2>日语口语技巧</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">🗣️</span>
            <h4> Shadowing</h4>
            <p>跟读是最有效的口语训练方法</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">📺</span>
            <h4>看日剧</h4>
            <p>通过日剧学习地道表达</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">💬</span>
            <h4>找语伴</h4>
            <p>与母语者交流提升最快</p>
          </div>
        </div>
      </section>
    </div>
  );
}
