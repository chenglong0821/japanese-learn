import { lessons } from './lessons';

export interface CourseVideo {
  id: number;
  lessonId: number;
  title: string;
  titleJP: string;
  bvid: string;
  page: number;
  duration: number;
  description: string;
  type: 'grammar' | 'textbook' | 'words' | 'review';
}

// 圆圆的日语教室 新标日语初级 课程视频
// B站合集: https://www.bilibili.com/video/BV1Ti4y1X7yZ
// 每课3个视频：语法、课文、单词

// 从 lessons 获取课程标题
const getLessonTitle = (lessonId: number) => {
  const lesson = lessons.find(l => l.id === lessonId);
  return lesson ? lesson.title : '';
};

const getLessonTitleJP = (lessonId: number) => {
  const lesson = lessons.find(l => l.id === lessonId);
  return lesson ? lesson.titleJP : '';
};

export const courseVideos: CourseVideo[] = [
  // ===== 初级上册 =====

  // 第1课
  { id: 1, lessonId: 1, title: getLessonTitle(1), titleJP: getLessonTitleJP(1), bvid: 'BV1Ti4y1X7yZ', page: 3, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 2, lessonId: 1, title: getLessonTitle(1), titleJP: getLessonTitleJP(1), bvid: 'BV1Ti4y1X7yZ', page: 4, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 3, lessonId: 1, title: getLessonTitle(1), titleJP: getLessonTitleJP(1), bvid: 'BV1Ti4y1X7yZ', page: 5, duration: 15, description: '单词讲解', type: 'words' },

  // 第2课
  { id: 4, lessonId: 2, title: getLessonTitle(2), titleJP: getLessonTitleJP(2), bvid: 'BV1Ti4y1X7yZ', page: 6, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 5, lessonId: 2, title: getLessonTitle(2), titleJP: getLessonTitleJP(2), bvid: 'BV1Ti4y1X7yZ', page: 7, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 6, lessonId: 2, title: getLessonTitle(2), titleJP: getLessonTitleJP(2), bvid: 'BV1Ti4y1X7yZ', page: 8, duration: 15, description: '单词讲解', type: 'words' },

  // 第3课
  { id: 7, lessonId: 3, title: getLessonTitle(3), titleJP: getLessonTitleJP(3), bvid: 'BV1Ti4y1X7yZ', page: 9, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 8, lessonId: 3, title: getLessonTitle(3), titleJP: getLessonTitleJP(3), bvid: 'BV1Ti4y1X7yZ', page: 10, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 9, lessonId: 3, title: getLessonTitle(3), titleJP: getLessonTitleJP(3), bvid: 'BV1Ti4y1X7yZ', page: 11, duration: 15, description: '单词讲解', type: 'words' },

  // 第4课
  { id: 10, lessonId: 4, title: getLessonTitle(4), titleJP: getLessonTitleJP(4), bvid: 'BV1Ti4y1X7yZ', page: 12, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 11, lessonId: 4, title: getLessonTitle(4), titleJP: getLessonTitleJP(4), bvid: 'BV1Ti4y1X7yZ', page: 13, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 12, lessonId: 4, title: getLessonTitle(4), titleJP: getLessonTitleJP(4), bvid: 'BV1Ti4y1X7yZ', page: 14, duration: 15, description: '单词讲解', type: 'words' },

  // 第1单元末
  { id: 13, lessonId: 0, title: '第1单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 15, duration: 45, description: '第1单元复习', type: 'review' },

  // 第5课
  { id: 14, lessonId: 5, title: getLessonTitle(5), titleJP: getLessonTitleJP(5), bvid: 'BV1Ti4y1X7yZ', page: 16, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 15, lessonId: 5, title: getLessonTitle(5), titleJP: getLessonTitleJP(5), bvid: 'BV1Ti4y1X7yZ', page: 17, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 16, lessonId: 5, title: getLessonTitle(5), titleJP: getLessonTitleJP(5), bvid: 'BV1Ti4y1X7yZ', page: 18, duration: 15, description: '单词讲解', type: 'words' },

  // 第6课
  { id: 17, lessonId: 6, title: getLessonTitle(6), titleJP: getLessonTitleJP(6), bvid: 'BV1Ti4y1X7yZ', page: 19, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 18, lessonId: 6, title: getLessonTitle(6), titleJP: getLessonTitleJP(6), bvid: 'BV1Ti4y1X7yZ', page: 20, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 19, lessonId: 6, title: getLessonTitle(6), titleJP: getLessonTitleJP(6), bvid: 'BV1Ti4y1X7yZ', page: 21, duration: 15, description: '单词讲解', type: 'words' },

  // 第7课
  { id: 20, lessonId: 7, title: getLessonTitle(7), titleJP: getLessonTitleJP(7), bvid: 'BV1Ti4y1X7yZ', page: 22, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 21, lessonId: 7, title: getLessonTitle(7), titleJP: getLessonTitleJP(7), bvid: 'BV1Ti4y1X7yZ', page: 23, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 22, lessonId: 7, title: getLessonTitle(7), titleJP: getLessonTitleJP(7), bvid: 'BV1Ti4y1X7yZ', page: 24, duration: 15, description: '单词讲解', type: 'words' },

  // 第8课
  { id: 23, lessonId: 8, title: getLessonTitle(8), titleJP: getLessonTitleJP(8), bvid: 'BV1Ti4y1X7yZ', page: 25, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 24, lessonId: 8, title: getLessonTitle(8), titleJP: getLessonTitleJP(8), bvid: 'BV1Ti4y1X7yZ', page: 26, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 25, lessonId: 8, title: getLessonTitle(8), titleJP: getLessonTitleJP(8), bvid: 'BV1Ti4y1X7yZ', page: 27, duration: 15, description: '单词讲解', type: 'words' },

  // 第2单元末
  { id: 26, lessonId: 0, title: '第2单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 28, duration: 45, description: '第2单元复习', type: 'review' },

  // 第9课
  { id: 27, lessonId: 9, title: getLessonTitle(9), titleJP: getLessonTitleJP(9), bvid: 'BV1Ti4y1X7yZ', page: 29, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 28, lessonId: 9, title: getLessonTitle(9), titleJP: getLessonTitleJP(9), bvid: 'BV1Ti4y1X7yZ', page: 30, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 29, lessonId: 9, title: getLessonTitle(9), titleJP: getLessonTitleJP(9), bvid: 'BV1Ti4y1X7yZ', page: 31, duration: 15, description: '单词讲解', type: 'words' },

  // 第10课
  { id: 30, lessonId: 10, title: getLessonTitle(10), titleJP: getLessonTitleJP(10), bvid: 'BV1Ti4y1X7yZ', page: 32, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 31, lessonId: 10, title: getLessonTitle(10), titleJP: getLessonTitleJP(10), bvid: 'BV1Ti4y1X7yZ', page: 33, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 32, lessonId: 10, title: getLessonTitle(10), titleJP: getLessonTitleJP(10), bvid: 'BV1Ti4y1X7yZ', page: 34, duration: 15, description: '单词讲解', type: 'words' },

  // 第11课
  { id: 33, lessonId: 11, title: getLessonTitle(11), titleJP: getLessonTitleJP(11), bvid: 'BV1Ti4y1X7yZ', page: 35, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 34, lessonId: 11, title: getLessonTitle(11), titleJP: getLessonTitleJP(11), bvid: 'BV1Ti4y1X7yZ', page: 36, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 35, lessonId: 11, title: getLessonTitle(11), titleJP: getLessonTitleJP(11), bvid: 'BV1Ti4y1X7yZ', page: 37, duration: 15, description: '单词讲解', type: 'words' },

  // 第12课
  { id: 36, lessonId: 12, title: getLessonTitle(12), titleJP: getLessonTitleJP(12), bvid: 'BV1Ti4y1X7yZ', page: 38, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 37, lessonId: 12, title: getLessonTitle(12), titleJP: getLessonTitleJP(12), bvid: 'BV1Ti4y1X7yZ', page: 39, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 38, lessonId: 12, title: getLessonTitle(12), titleJP: getLessonTitleJP(12), bvid: 'BV1Ti4y1X7yZ', page: 40, duration: 15, description: '单词讲解', type: 'words' },

  // 第3单元末
  { id: 39, lessonId: 0, title: '第3单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 41, duration: 45, description: '第3单元复习', type: 'review' },

  // 第13课
  { id: 40, lessonId: 13, title: getLessonTitle(13), titleJP: getLessonTitleJP(13), bvid: 'BV1Ti4y1X7yZ', page: 42, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 41, lessonId: 13, title: getLessonTitle(13), titleJP: getLessonTitleJP(13), bvid: 'BV1Ti4y1X7yZ', page: 43, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 42, lessonId: 13, title: getLessonTitle(13), titleJP: getLessonTitleJP(13), bvid: 'BV1Ti4y1X7yZ', page: 44, duration: 15, description: '单词讲解', type: 'words' },

  // 第14课
  { id: 43, lessonId: 14, title: getLessonTitle(14), titleJP: getLessonTitleJP(14), bvid: 'BV1Ti4y1X7yZ', page: 45, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 44, lessonId: 14, title: getLessonTitle(14), titleJP: getLessonTitleJP(14), bvid: 'BV1Ti4y1X7yZ', page: 46, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 45, lessonId: 14, title: getLessonTitle(14), titleJP: getLessonTitleJP(14), bvid: 'BV1Ti4y1X7yZ', page: 47, duration: 15, description: '单词讲解', type: 'words' },

  // 第15课
  { id: 46, lessonId: 15, title: getLessonTitle(15), titleJP: getLessonTitleJP(15), bvid: 'BV1Ti4y1X7yZ', page: 49, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 47, lessonId: 15, title: getLessonTitle(15), titleJP: getLessonTitleJP(15), bvid: 'BV1Ti4y1X7yZ', page: 50, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 48, lessonId: 15, title: getLessonTitle(15), titleJP: getLessonTitleJP(15), bvid: 'BV1Ti4y1X7yZ', page: 51, duration: 15, description: '单词讲解', type: 'words' },

  // 第16课
  { id: 49, lessonId: 16, title: getLessonTitle(16), titleJP: getLessonTitleJP(16), bvid: 'BV1Ti4y1X7yZ', page: 52, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 50, lessonId: 16, title: getLessonTitle(16), titleJP: getLessonTitleJP(16), bvid: 'BV1Ti4y1X7yZ', page: 53, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 51, lessonId: 16, title: getLessonTitle(16), titleJP: getLessonTitleJP(16), bvid: 'BV1Ti4y1X7yZ', page: 54, duration: 15, description: '单词讲解', type: 'words' },

  // 第4单元末
  { id: 52, lessonId: 0, title: '第4单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 55, duration: 45, description: '第4单元复习', type: 'review' },

  // 第17课
  { id: 53, lessonId: 17, title: getLessonTitle(17), titleJP: getLessonTitleJP(17), bvid: 'BV1Ti4y1X7yZ', page: 56, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 54, lessonId: 17, title: getLessonTitle(17), titleJP: getLessonTitleJP(17), bvid: 'BV1Ti4y1X7yZ', page: 57, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 55, lessonId: 17, title: getLessonTitle(17), titleJP: getLessonTitleJP(17), bvid: 'BV1Ti4y1X7yZ', page: 58, duration: 15, description: '单词讲解', type: 'words' },

  // 第18课
  { id: 56, lessonId: 18, title: getLessonTitle(18), titleJP: getLessonTitleJP(18), bvid: 'BV1Ti4y1X7yZ', page: 59, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 57, lessonId: 18, title: getLessonTitle(18), titleJP: getLessonTitleJP(18), bvid: 'BV1Ti4y1X7yZ', page: 60, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 58, lessonId: 18, title: getLessonTitle(18), titleJP: getLessonTitleJP(18), bvid: 'BV1Ti4y1X7yZ', page: 61, duration: 15, description: '单词讲解', type: 'words' },

  // 第19课
  { id: 59, lessonId: 19, title: getLessonTitle(19), titleJP: getLessonTitleJP(19), bvid: 'BV1Ti4y1X7yZ', page: 62, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 60, lessonId: 19, title: getLessonTitle(19), titleJP: getLessonTitleJP(19), bvid: 'BV1Ti4y1X7yZ', page: 63, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 61, lessonId: 19, title: getLessonTitle(19), titleJP: getLessonTitleJP(19), bvid: 'BV1Ti4y1X7yZ', page: 64, duration: 15, description: '单词讲解', type: 'words' },

  // 第20课
  { id: 62, lessonId: 20, title: getLessonTitle(20), titleJP: getLessonTitleJP(20), bvid: 'BV1Ti4y1X7yZ', page: 65, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 63, lessonId: 20, title: getLessonTitle(20), titleJP: getLessonTitleJP(20), bvid: 'BV1Ti4y1X7yZ', page: 66, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 64, lessonId: 20, title: getLessonTitle(20), titleJP: getLessonTitleJP(20), bvid: 'BV1Ti4y1X7yZ', page: 67, duration: 15, description: '单词讲解', type: 'words' },

  // 第5单元末
  { id: 65, lessonId: 0, title: '第5单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 68, duration: 45, description: '第5单元复习', type: 'review' },

  // 第21课
  { id: 66, lessonId: 21, title: getLessonTitle(21), titleJP: getLessonTitleJP(21), bvid: 'BV1Ti4y1X7yZ', page: 69, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 67, lessonId: 21, title: getLessonTitle(21), titleJP: getLessonTitleJP(21), bvid: 'BV1Ti4y1X7yZ', page: 70, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 68, lessonId: 21, title: getLessonTitle(21), titleJP: getLessonTitleJP(21), bvid: 'BV1Ti4y1X7yZ', page: 71, duration: 15, description: '单词讲解', type: 'words' },

  // 第22课
  { id: 69, lessonId: 22, title: getLessonTitle(22), titleJP: getLessonTitleJP(22), bvid: 'BV1Ti4y1X7yZ', page: 72, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 70, lessonId: 22, title: getLessonTitle(22), titleJP: getLessonTitleJP(22), bvid: 'BV1Ti4y1X7yZ', page: 73, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 71, lessonId: 22, title: getLessonTitle(22), titleJP: getLessonTitleJP(22), bvid: 'BV1Ti4y1X7yZ', page: 74, duration: 15, description: '单词讲解', type: 'words' },

  // 第23课
  { id: 72, lessonId: 23, title: getLessonTitle(23), titleJP: getLessonTitleJP(23), bvid: 'BV1Ti4y1X7yZ', page: 75, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 73, lessonId: 23, title: getLessonTitle(23), titleJP: getLessonTitleJP(23), bvid: 'BV1Ti4y1X7yZ', page: 76, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 74, lessonId: 23, title: getLessonTitle(23), titleJP: getLessonTitleJP(23), bvid: 'BV1Ti4y1X7yZ', page: 77, duration: 15, description: '单词讲解', type: 'words' },

  // 第24课
  { id: 75, lessonId: 24, title: getLessonTitle(24), titleJP: getLessonTitleJP(24), bvid: 'BV1Ti4y1X7yZ', page: 79, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 76, lessonId: 24, title: getLessonTitle(24), titleJP: getLessonTitleJP(24), bvid: 'BV1Ti4y1X7yZ', page: 80, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 77, lessonId: 24, title: getLessonTitle(24), titleJP: getLessonTitleJP(24), bvid: 'BV1Ti4y1X7yZ', page: 81, duration: 15, description: '单词讲解', type: 'words' },

  // 第6单元末
  { id: 78, lessonId: 0, title: '第6单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 82, duration: 45, description: '第6单元复习', type: 'review' },

  // 第25课 (N4总结)
  { id: 79, lessonId: 25, title: getLessonTitle(25), titleJP: getLessonTitleJP(25), bvid: 'BV1Ti4y1X7yZ', page: 85, duration: 90, description: '初级上册总复习', type: 'review' },

  // ===== 初级下册 (26-48课) =====

  // 第26课
  { id: 80, lessonId: 26, title: getLessonTitle(26), titleJP: getLessonTitleJP(26), bvid: 'BV1Ti4y1X7yZ', page: 86, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 81, lessonId: 26, title: getLessonTitle(26), titleJP: getLessonTitleJP(26), bvid: 'BV1Ti4y1X7yZ', page: 87, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 82, lessonId: 26, title: getLessonTitle(26), titleJP: getLessonTitleJP(26), bvid: 'BV1Ti4y1X7yZ', page: 88, duration: 15, description: '单词讲解', type: 'words' },

  // 第7单元末
  { id: 83, lessonId: 0, title: '第7单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 89, duration: 45, description: '第7单元复习', type: 'review' },

  // 第27-36课 (下册课程需要确认分P编号)
  { id: 84, lessonId: 27, title: getLessonTitle(27), titleJP: getLessonTitleJP(27), bvid: 'BV1Ti4y1X7yZ', page: 90, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 85, lessonId: 27, title: getLessonTitle(27), titleJP: getLessonTitleJP(27), bvid: 'BV1Ti4y1X7yZ', page: 91, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 86, lessonId: 27, title: getLessonTitle(27), titleJP: getLessonTitleJP(27), bvid: 'BV1Ti4y1X7yZ', page: 92, duration: 15, description: '单词讲解', type: 'words' },

  { id: 87, lessonId: 28, title: getLessonTitle(28), titleJP: getLessonTitleJP(28), bvid: 'BV1Ti4y1X7yZ', page: 93, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 88, lessonId: 28, title: getLessonTitle(28), titleJP: getLessonTitleJP(28), bvid: 'BV1Ti4y1X7yZ', page: 94, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 89, lessonId: 28, title: getLessonTitle(28), titleJP: getLessonTitleJP(28), bvid: 'BV1Ti4y1X7yZ', page: 95, duration: 15, description: '单词讲解', type: 'words' },

  { id: 90, lessonId: 29, title: getLessonTitle(29), titleJP: getLessonTitleJP(29), bvid: 'BV1Ti4y1X7yZ', page: 96, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 91, lessonId: 29, title: getLessonTitle(29), titleJP: getLessonTitleJP(29), bvid: 'BV1Ti4y1X7yZ', page: 97, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 92, lessonId: 29, title: getLessonTitle(29), titleJP: getLessonTitleJP(29), bvid: 'BV1Ti4y1X7yZ', page: 98, duration: 15, description: '单词讲解', type: 'words' },

  { id: 93, lessonId: 30, title: getLessonTitle(30), titleJP: getLessonTitleJP(30), bvid: 'BV1Ti4y1X7yZ', page: 99, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 94, lessonId: 30, title: getLessonTitle(30), titleJP: getLessonTitleJP(30), bvid: 'BV1Ti4y1X7yZ', page: 100, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 95, lessonId: 30, title: getLessonTitle(30), titleJP: getLessonTitleJP(30), bvid: 'BV1Ti4y1X7yZ', page: 101, duration: 15, description: '单词讲解', type: 'words' },

  // 第8单元末
  { id: 96, lessonId: 0, title: '第8单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 102, duration: 45, description: '第8单元复习', type: 'review' },

  { id: 97, lessonId: 31, title: getLessonTitle(31), titleJP: getLessonTitleJP(31), bvid: 'BV1Ti4y1X7yZ', page: 103, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 98, lessonId: 31, title: getLessonTitle(31), titleJP: getLessonTitleJP(31), bvid: 'BV1Ti4y1X7yZ', page: 104, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 99, lessonId: 31, title: getLessonTitle(31), titleJP: getLessonTitleJP(31), bvid: 'BV1Ti4y1X7yZ', page: 105, duration: 15, description: '单词讲解', type: 'words' },

  { id: 100, lessonId: 32, title: getLessonTitle(32), titleJP: getLessonTitleJP(32), bvid: 'BV1Ti4y1X7yZ', page: 106, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 101, lessonId: 32, title: getLessonTitle(32), titleJP: getLessonTitleJP(32), bvid: 'BV1Ti4y1X7yZ', page: 107, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 102, lessonId: 32, title: getLessonTitle(32), titleJP: getLessonTitleJP(32), bvid: 'BV1Ti4y1X7yZ', page: 108, duration: 15, description: '单词讲解', type: 'words' },

  { id: 103, lessonId: 33, title: getLessonTitle(33), titleJP: getLessonTitleJP(33), bvid: 'BV1Ti4y1X7yZ', page: 109, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 104, lessonId: 33, title: getLessonTitle(33), titleJP: getLessonTitleJP(33), bvid: 'BV1Ti4y1X7yZ', page: 110, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 105, lessonId: 33, title: getLessonTitle(33), titleJP: getLessonTitleJP(33), bvid: 'BV1Ti4y1X7yZ', page: 111, duration: 15, description: '单词讲解', type: 'words' },

  { id: 106, lessonId: 34, title: getLessonTitle(34), titleJP: getLessonTitleJP(34), bvid: 'BV1Ti4y1X7yZ', page: 112, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 107, lessonId: 34, title: getLessonTitle(34), titleJP: getLessonTitleJP(34), bvid: 'BV1Ti4y1X7yZ', page: 113, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 108, lessonId: 34, title: getLessonTitle(34), titleJP: getLessonTitleJP(34), bvid: 'BV1Ti4y1X7yZ', page: 114, duration: 15, description: '单词讲解', type: 'words' },

  // 第9单元末
  { id: 109, lessonId: 0, title: '第9单元末', titleJP: '', bvid: 'BV1Ti4y1X7yZ', page: 115, duration: 45, description: '第9单元复习', type: 'review' },

  { id: 110, lessonId: 35, title: getLessonTitle(35), titleJP: getLessonTitleJP(35), bvid: 'BV1Ti4y1X7yZ', page: 116, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 111, lessonId: 35, title: getLessonTitle(35), titleJP: getLessonTitleJP(35), bvid: 'BV1Ti4y1X7yZ', page: 117, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 112, lessonId: 35, title: getLessonTitle(35), titleJP: getLessonTitleJP(35), bvid: 'BV1Ti4y1X7yZ', page: 118, duration: 15, description: '单词讲解', type: 'words' },

  { id: 113, lessonId: 36, title: getLessonTitle(36), titleJP: getLessonTitleJP(36), bvid: 'BV1Ti4y1X7yZ', page: 119, duration: 30, description: '语法讲解', type: 'grammar' },
  { id: 114, lessonId: 36, title: getLessonTitle(36), titleJP: getLessonTitleJP(36), bvid: 'BV1Ti4y1X7yZ', page: 120, duration: 20, description: '课文精讲', type: 'textbook' },
  { id: 115, lessonId: 36, title: getLessonTitle(36), titleJP: getLessonTitleJP(36), bvid: 'BV1Ti4y1X7yZ', page: 121, duration: 15, description: '单词讲解', type: 'words' },

  // N3/N2语法 (37-48课)
  { id: 116, lessonId: 37, title: getLessonTitle(37), titleJP: getLessonTitleJP(37), bvid: 'BV1Ti4y1X7yZ', page: 122, duration: 30, description: 'N3语法入门', type: 'grammar' },
  { id: 117, lessonId: 38, title: getLessonTitle(38), titleJP: getLessonTitleJP(38), bvid: 'BV1Ti4y1X7yZ', page: 123, duration: 30, description: 'N3语法学习', type: 'grammar' },
  { id: 118, lessonId: 39, title: getLessonTitle(39), titleJP: getLessonTitleJP(39), bvid: 'BV1Ti4y1X7yZ', page: 124, duration: 30, description: 'N3语法学习', type: 'grammar' },
  { id: 119, lessonId: 40, title: getLessonTitle(40), titleJP: getLessonTitleJP(40), bvid: 'BV1Ti4y1X7yZ', page: 125, duration: 30, description: 'N3语法学习', type: 'grammar' },
  { id: 120, lessonId: 41, title: getLessonTitle(41), titleJP: getLessonTitleJP(41), bvid: 'BV1Ti4y1X7yZ', page: 126, duration: 30, description: 'N3语法学习', type: 'grammar' },
  { id: 121, lessonId: 42, title: getLessonTitle(42), titleJP: getLessonTitleJP(42), bvid: 'BV1Ti4y1X7yZ', page: 127, duration: 30, description: 'N3语法学习', type: 'grammar' },
  { id: 122, lessonId: 43, title: getLessonTitle(43), titleJP: getLessonTitleJP(43), bvid: 'BV1Ti4y1X7yZ', page: 128, duration: 30, description: 'N3语法学习', type: 'grammar' },

  { id: 123, lessonId: 44, title: getLessonTitle(44), titleJP: getLessonTitleJP(44), bvid: 'BV1Ti4y1X7yZ', page: 129, duration: 30, description: 'N2语法入门', type: 'grammar' },
  { id: 124, lessonId: 45, title: getLessonTitle(45), titleJP: getLessonTitleJP(45), bvid: 'BV1Ti4y1X7yZ', page: 130, duration: 30, description: 'N2语法学习', type: 'grammar' },
  { id: 125, lessonId: 46, title: getLessonTitle(46), titleJP: getLessonTitleJP(46), bvid: 'BV1Ti4y1X7yZ', page: 131, duration: 30, description: 'N2语法学习', type: 'grammar' },
  { id: 126, lessonId: 47, title: getLessonTitle(47), titleJP: getLessonTitleJP(47), bvid: 'BV1Ti4y1X7yZ', page: 132, duration: 30, description: 'N2语法学习', type: 'grammar' },

  // 第48课 N2总复习
  { id: 127, lessonId: 48, title: getLessonTitle(48), titleJP: getLessonTitleJP(48), bvid: 'BV1Ti4y1X7yZ', page: 133, duration: 90, description: '初级下册总复习', type: 'review' },
];

// 按课获取视频
export const getVideosByLesson = (lessonId: number): CourseVideo[] => {
  return courseVideos.filter(v => v.lessonId === lessonId);
};

// 获取单个视频URL
export const getVideoUrl = (bvid: string, page: number): string => {
  return `https://player.bilibili.com/player.html?bvid=${bvid}&page=${page}`;
};
