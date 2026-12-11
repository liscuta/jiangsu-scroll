import { storySchema, type Story } from '../schema'
import { ch01 } from './ch01'
import { codex } from './codex'

// 《江左补卷录》· 卷一样板：本轮只含第一章（南京）；后续各章接线见 docs/story-bible.md。
export const jiangsu: Story = storySchema.parse({
  id: 'jiangsu',
  title: '江左补卷录',
  tagline: '十二处风物，一处一匠 · 沿江淮运河补一卷残画',
  cover: 'ch01.jpg',
  codex,
  chapters: [ch01],
  endings: [
    {
      id: 'e-trust',
      when: '受托',
      title: '卷一 · 一纸之托',
      epilogue:
        '那封信还在你的包里，封口压着一片干桂花。夜里你把小笺压平，又读了一遍：画心残处，问姑苏绣娘。窗外，梧桐叶还在落。你想，下一程是姑苏，一件事是补画，另一件是送信，路上也许是同一个人。',
    },
    {
      id: 'e-next',
      title: '卷一 · 待续',
      epilogue:
        '小笺上的字，墨色很淡，却看得清：画心残处，问姑苏绣娘。窗外，梧桐叶还在落。你把画重新卷起，收进樟木匣。十二处风物，才走了一处。下一程，是姑苏。',
    },
  ],
})
