import type { GrammarPoint } from '../types';

export const grammarPoints: GrammarPoint[] = [
  // 第1课
  {
    id: 'g001',
    title: 'です',
    form: '名词 + です',
    meaning: '表示判断、状态',
    usage: '用于判断句，表示"是..."',
    examples: [
      { japanese: '私は学生です。', meaning: '我是学生。' },
      { japanese: '彼は先生です。', meaning: '他是老师。' },
    ],
    lesson: 1,
    level: 'N5',
  },
  {
    id: 'g002',
    title: 'か',
    form: '...か？',
    meaning: '疑问',
    usage: '用于疑问句',
    examples: [
      { japanese: 'あなたは学生ですか。', meaning: '你是学生吗？' },
      { japanese: 'あれは何ですか。', meaning: '那是什么？' },
    ],
    lesson: 1,
    level: 'N5',
  },
  {
    id: 'g003',
    title: 'ではありません',
    form: '名词 + ではありません',
    meaning: '否定',
    usage: '表示"不是..."',
    examples: [
      { japanese: '私は学生ではありません。', meaning: '我不是学生。' },
      { japanese: 'あれは本ではありません。', meaning: '那不是书。' },
    ],
    lesson: 1,
    level: 'N5',
  },

  // 第2课
  {
    id: 'g004',
    title: 'これ/それ/あれ',
    form: 'これ/それ/あれ + です',
    meaning: '指示代词',
    usage: 'これ=近称，それ=中称，あれ=远称',
    examples: [
      { japanese: 'これは本です。', meaning: '这是书。' },
      { japanese: 'それは誰の傘ですか。', meaning: '那是谁的伞？' },
    ],
    lesson: 2,
    level: 'N5',
  },
  {
    id: 'g005',
    title: 'の',
    form: '名词 + の + 名词',
    meaning: '的',
    usage: '表示所属、属性',
    examples: [
      { japanese: 'これは私の本です。', meaning: '这是我的书。' },
      { japanese: 'あの人は田中先生の中です。', meaning: '那个人是田中老师的学生。' },
    ],
    lesson: 2,
    level: 'N5',
  },

  // 第3课
  {
    id: 'g006',
    title: 'ここ/そこ/あそこ/どこ',
    form: '场所词 + です',
    meaning: '指示场所',
    usage: '这里/那里/那里（远）/哪里',
    examples: [
      { japanese: 'ここは学校です。', meaning: '这里是学校。' },
      { japanese: '銀行はどこですか。', meaning: '银行在哪里？' },
    ],
    lesson: 3,
    level: 'N5',
  },
  {
    id: 'g007',
    title: 'たいへんな',
    form: 'たいへんな + 名词',
    meaning: '非常',
    usage: '表示程度很高',
    examples: [
      { japanese: '日本はたいへんな山が多い。', meaning: '日本有很多山。' },
    ],
    lesson: 3,
    level: 'N5',
  },

  // 第4课
  {
    id: 'g008',
    title: 'あります/います',
    form: '名词 + が + あります/います',
    meaning: '存在',
    usage: '事物用あります，人/动物用います',
    examples: [
      { japanese: '机の上に本があります。', meaning: '桌子上有书。' },
      { japanese: '部屋に人がいます。', meaning: '房间里有人。' },
    ],
    lesson: 4,
    level: 'N5',
  },
  {
    id: 'g009',
    title: 'へ',
    form: '名词 + へ + 动词',
    meaning: '方向',
    usage: '表示移动方向',
    examples: [
      { japanese: '学校へ 行きます。', meaning: '去学校。' },
      { japanese: '銀行へ 行きます。', meaning: '去银行。' },
    ],
    lesson: 4,
    level: 'N5',
  },

  // 第5课
  {
    id: 'g010',
    title: 'に',
    form: '时间 + に + 动词',
    meaning: '时间',
    usage: '表示动作发生的时间',
    examples: [
      { japanese: '九時に 起きます。', meaning: '9点起床。' },
      { japanese: '日曜日に 学校へ 行きます。', meaning: '星期天去学校。' },
    ],
    lesson: 5,
    level: 'N5',
  },
  {
    id: 'g011',
    title: 'から/まで',
    form: 'から...まで',
    meaning: '从...到...',
    usage: '表示时间或空间的起点和终点',
    examples: [
      { japanese: '九時 から 五時 まで 勉強します。', meaning: '从9点学习到5点。' },
      { japanese: '東京 から 大阪 まで で行きます。', meaning: '从东京去大阪。' },
    ],
    lesson: 5,
    level: 'N5',
  },

  // 第6课
  {
    id: 'g012',
    title: 'が',
    form: '名词 + が + 动词',
    meaning: '主语',
    usage: '提示主语',
    examples: [
      { japanese: '犬が います。', meaning: '有狗。' },
      { japanese: '花が好きです。', meaning: '喜欢花。' },
    ],
    lesson: 6,
    level: 'N5',
  },
  {
    id: 'g013',
    title: '好きです',
    form: '名词 + が + 好きですか',
    meaning: '喜欢',
    usage: '表示爱好',
    examples: [
      { japanese: '音楽が好きです。', meaning: '喜欢音乐。' },
      { japanese: 'スポーツが好きですか。', meaning: '你喜欢运动吗？' },
    ],
    lesson: 6,
    level: 'N5',
  },

  // 第7课
  {
    id: 'g014',
    title: 'を',
    form: '名词 + を + 动词',
    meaning: '宾语',
    usage: '提示宾语',
    examples: [
      { japanese: 'ご飯を食べます。', meaning: '吃饭。' },
      { japanese: '新聞を読みます。', meaning: '读报纸。' },
    ],
    lesson: 7,
    level: 'N5',
  },
  {
    id: 'g015',
    title: 'ください',
    form: '名词をください / 动词てください',
    meaning: '请给我...',
    usage: '表示请求',
    examples: [
      { japanese: '水をください。', meaning: '请给我水。' },
      { japanese: 'この本を読んでください。', meaning: '请读这本书。' },
    ],
    lesson: 7,
    level: 'N5',
  },

  // 第8课
  {
    id: 'g016',
    title: 'ます形',
    form: '动词ます形',
    meaning: '动词ます形',
    usage: '动词的礼貌形',
    examples: [
      { japanese: '見ます → 見て → 見た', meaning: '看' },
      { japanese: '聞きます → 聞いて → 聞いた', meaning: '听' },
    ],
    lesson: 8,
    level: 'N5',
  },
  {
    id: 'g017',
    title: 'ませんでした',
    form: '动词ません + でした',
    meaning: '过去否定',
    usage: '表示过去没有做某事',
    examples: [
      { japanese: '昨日 学校へ 行きませんでした。', meaning: '昨天没去学校。' },
      { japanese: '朝ごはんを 食べませんでした。', meaning: '没吃早餐。' },
    ],
    lesson: 8,
    level: 'N5',
  },

  // 第9课
  {
    id: 'g018',
    title: 'ます/ません',
    form: '动词ます/ません',
    meaning: '现在/将来',
    usage: '动词现在/将来时',
    examples: [
      { japanese: '学校へ 行きます。', meaning: '去学校。' },
      { japanese: '学校へ 行きません。', meaning: '不去学校。' },
    ],
    lesson: 9,
    level: 'N5',
  },
  {
    id: 'g019',
    title: 'ました',
    form: '动词ました',
    meaning: '过去',
    usage: '表示过去发生的动作',
    examples: [
      { japanese: '昨日 映画を 見ました。', meaning: '昨天看了电影。' },
      { japanese: '朝 六時に 起きました。', meaning: '早上6点起床了。' },
    ],
    lesson: 9,
    level: 'N5',
  },

  // 第10课
  {
    id: 'g020',
    title: 'たいです',
    form: '动词ます形 + たいです',
    meaning: '想...',
    usage: '表示想要做某事',
    examples: [
      { japanese: '寿司を食べたいです。', meaning: '想吃寿司。' },
      { japanese: '日本へ 行きたいです。', meaning: '想去日本。' },
    ],
    lesson: 10,
    level: 'N5',
  },
  {
    id: 'g021',
    title: 'ましょう',
    form: '动词ましょう',
    meaning: '让我们...',
    usage: '表示建议、号召',
    examples: [
      { japanese: '一緒に 行きましょう。', meaning: '一起去吧。' },
      { japanese: '勉強しましょう。', meaning: '学习吧。' },
    ],
    lesson: 10,
    level: 'N5',
  },

  // 第11课
  {
    id: 'g022',
    title: 'です',
    form: '名词/形容词 + です',
    meaning: '判断',
    usage: '名词/形容词接です',
    examples: [
      { japanese: 'きれいです。', meaning: '漂亮。' },
      { japanese: '元気です。', meaning: '健康/精神。' },
    ],
    lesson: 11,
    level: 'N5',
  },
  {
    id: 'g023',
    title: 'くないです',
    form: '形容词い → くないです',
    meaning: '不...',
    usage: '形容词否定形',
    examples: [
      { japanese: '高くありません。', meaning: '不高。' },
      { japanese: '美味しくないです。', meaning: '不好吃。' },
    ],
    lesson: 11,
    level: 'N5',
  },

  // 第12课
  {
    id: 'g024',
    title: ' оченьです',
    form: '名词/形容词 + です',
    meaning: '非常...',
    usage: '强调程度',
    examples: [
      { japanese: 'とても可爱いです。', meaning: '非常可爱。' },
      { japanese: '極めて有用です。', meaning: '非常有用。' },
    ],
    lesson: 12,
    level: 'N5',
  },

  // 更多语法点...
];

// 按课分类
export const grammarByLesson: Record<number, GrammarPoint[]> = {};
grammarPoints.forEach(grammar => {
  if (grammar.lesson) {
    if (!grammarByLesson[grammar.lesson]) {
      grammarByLesson[grammar.lesson] = [];
    }
    grammarByLesson[grammar.lesson].push(grammar);
  }
});

// 按级别分类
export const grammarByLevel: Record<string, GrammarPoint[]> = {
  N5: grammarPoints.filter(g => g.level === 'N5'),
  N4: grammarPoints.filter(g => g.level === 'N4'),
  N3: grammarPoints.filter(g => g.level === 'N3'),
  N2: grammarPoints.filter(g => g.level === 'N2'),
};

export default grammarPoints;
