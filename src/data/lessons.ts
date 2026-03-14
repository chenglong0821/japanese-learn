export interface Lesson {
  id: number;
  title: string;
  titleJP: string;
  description: string;
  vocabularyCount: number;
  grammarCount: number;
  duration: number;
}

export const lessons: Lesson[] = [
  // 新标日语初级 上册 (1-25课)
  { id: 1, title: '日语自我介绍', titleJP: '自我介绍', description: '学习基本问候语和自我介绍', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 2, title: '指示代词', titleJP: 'これ/それ/あれ', description: '学习这、那、哪的日语表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 3, title: '场所表达', titleJP: 'ここ/そこ/あそこ', description: '学习场所的表达方式', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 4, title: '存在句', titleJP: 'あります/います', description: '学习人和物的存在表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 5, title: '时间表达', titleJP: '時間', description: '学习时间、星期、月份的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 6, title: '爱好', titleJP: 'が好きです', description: '学习表达喜欢和讨厌', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 7, title: '请求表达', titleJP: 'てください', description: '学习请求和邀请的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 8, title: '过去式', titleJP: 'ました/ませんでした', description: '学习动词过去式的变化', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 9, title: '动词ます形', titleJP: '動詞ます形', description: '学习动词的礼貌形', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 10, title: '愿望和建议', titleJP: 'たいです/ましょう', description: '学习表达想要和建议', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 11, title: '形容词', titleJP: '形容詞', description: '学习形容词的使用', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 12, title: '形容动词', titleJP: '形容動詞', description: '学习形容动词的使用', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 13, title: '天气和气候', titleJP: '天気', description: '学习天气相关表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 14, title: '家庭成员', titleJP: '家族', description: '学习家庭成员的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 15, title: '比较表达', titleJP: '比較', description: '学习比较的表达方式', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 16, title: '能力表达', titleJP: 'ことができます', description: '学习可能形的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 17, title: '原因理由', titleJP: ' потому что', description: '学习原因和理由的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 18, title: '并列表达', titleJP: 'と/や', description: '学习并列的表达方式', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 19, title: '数量词', titleJP: '数量詞', description: '学习数量词的使用', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 20, title: '动词て形', titleJP: '動詞て形', description: '学习动词て形的变法', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 21, title: '动作进行', titleJP: 'ている', description: '学习正在进行的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 22, title: '许可禁止', titleJP: 'てもいい/てはいけない', description: '学习许可和禁止的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 23, title: '经验表达', titleJP: 'たことがあります', description: '学习经验的相关表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 24, title: '推测', titleJP: 'ようです/ようです', description: '学习推测的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 25, title: 'N4总结', titleJP: 'まとめ', description: '初级上册总复习', vocabularyCount: 20, grammarCount: 3, duration: 90 },

  // 新标日语初级 下册 (26-48课)
  { id: 26, title: '命令表达', titleJP: '命令文', description: '学习命令形的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 27, title: '授受关系', titleJP: '授受動詞', description: '学习授受动词的使用', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 28, title: '使役形', titleJP: '使役形', description: '学习使役形的变法和使用', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 29, title: '被动形', titleJP: '受身形', description: '学习被动形的变法', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 30, title: '敬语入门', titleJP: '敬語', description: '学习基础的敬语表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 31, title: '条件表达', titleJP: 'と/ば/たら', description: '学习条件句的表达', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 32, title: '目的表达', titleJP: 'ためです', description: '学习目的的表达方式', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 33, title: '样态推测', titleJP: 'そうです', description: '学习样态推测的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 34, title: '传闻', titleJP: 'そうです', description: '学习传闻的表达', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 35, title: '程度副词', titleJP: '程度副詞', description: '学习程度副词的使用', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 36, title: '复合动词', titleJP: '複合動詞', description: '学习复合动词', vocabularyCount: 15, grammarCount: 2, duration: 60 },
  { id: 37, title: ' N3语法入门1', titleJP: 'N3文法1', description: '开始接触N3级别语法', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 38, title: ' N3语法入门2', titleJP: 'N3文法2', description: 'N3级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 39, title: ' N3语法入门3', titleJP: 'N3文法3', description: 'N3级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 40, title: ' N3语法入门4', titleJP: 'N3文法4', description: 'N3级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 41, title: ' N3语法入门5', titleJP: 'N3文法5', description: 'N3级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 42, title: ' N3语法入门6', titleJP: 'N3文法6', description: 'N3级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 43, title: ' N3语法入门7', titleJP: 'N3文法7', description: 'N3级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 44, title: ' N2语法入门1', titleJP: 'N2文法1', description: '开始N2级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 45, title: ' N2语法入门2', titleJP: 'N2文法2', description: 'N2级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 46, title: ' N2语法入门3', titleJP: 'N2文法3', description: 'N2级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 47, title: ' N2语法入门4', titleJP: 'N2文法4', description: 'N2级别语法学习', vocabularyCount: 15, grammarCount: 3, duration: 60 },
  { id: 48, title: ' N2总复习', titleJP: 'まとめ', description: '初级下册总复习，N2基础巩固', vocabularyCount: 20, grammarCount: 5, duration: 90 },
];

export default lessons;
