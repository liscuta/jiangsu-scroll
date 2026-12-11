import type { CodexEntry } from '../schema'

// 苏韵风物笺：本章 5 条。事实均经检索核对；虚构人物不进词条。
export const codex: CodexEntry[] = [
  {
    id: 'yunjin',
    image: { file: 'cx-yunjin.jpg', credit: '南京云锦大花楼木织机 · 摄影 KongFu Wang · CC BY-SA 2.0 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Nanjing_Brocade_Loom.jpg' },
    title: '南京云锦',
    subtitle: '寸锦寸金 · 人类非物质文化遗产',
    category: 'craft',
    city: '南京',
    summary:
      '云锦是南京的织锦，素有「寸锦寸金」之称。它用一台高近四米的大花楼木织机织成，必须两个人上下配合：一人坐在花楼上提拉花本上的线，管经线起落，一人坐在机下投梭织纬，用「通经断纬」「挖花盘织」的手法把金线与彩线织进去。熟练的师傅配合，一天也只织得出几厘米。2009 年，南京云锦织造技艺列入联合国教科文组织人类非物质文化遗产代表作名录。',
    highlight: '上头的人像在输入，下头的人像在显示——一台木机里，已经有了最早的「编程」。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/南京云锦',
  },
  {
    id: 'mingchengqiang',
    image: { file: 'cx-wall.jpg', credit: '南京明城墙带铭文的城砖 · 摄影 Gary Todd · CC0 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Nanjing_City_Wall_Brick_with_Maker%27s_Mark_(10150866525).jpg' },
    title: '明城墙',
    subtitle: '物勒工名 · 长江上漂来的城墙',
    category: 'architecture',
    city: '南京',
    summary:
      '南京明城墙始建于明初，是中国现存规模最大的古代城垣之一。城砖来自长江中下游的许多府县，水运至南京；砖侧多模印铭文，记着府县监造的官吏、窑匠和人夫的名字，砖若不合格，可以一路追到具体的人身上——这就是「物勒工名」。六百多年后，这些砖大多仍在城墙里，那些名字也还在。',
    highlight: '一块砖，把烧它的人都写进去了。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/南京城墙',
  },
  {
    id: 'qinhuai-dengcai',
    image: { file: 'cx-lantern.jpg', credit: '秦淮灯会 · 摄影 Zhou Guanhuai · CC BY-SA 4.0 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Qinhuai_Lantern_Fair_2017.jpg' },
    title: '秦淮灯会',
    subtitle: '金陵灯彩 · 国家级非遗',
    category: 'craft',
    city: '南京',
    summary:
      '秦淮灯会又称金陵灯会，以夫子庙一带为中心，每逢春节、元宵，沿秦淮河悬灯数里。灯彩的工艺从扎骨架、糊纱绢到绘彩、点睛，样样靠手，花灯的样式也随岁月更换。2006 年，秦淮灯会列入首批国家级非物质文化遗产名录（民俗类）。夜里沿河走一遍，灯影落在水里，人也成了画里的一笔。',
    highlight: '一河灯影，真假各半。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/秦淮灯会',
  },
  {
    id: 'jinbo',
    image: { file: 'cx-gold.webp', credit: '金箔锻制案头 · 程序化青绿工笔代码渲染（非实拍）· 本作插画' },
    title: '南京金箔',
    subtitle: '薄如蝉翼 · 国家级非遗',
    category: 'craft',
    city: '南京',
    summary:
      '金陵金箔的锻制技艺相传起于六朝，盛于明清。一小块金条要经过配料、化金、拍叶、落金、打开子、切箔等十余道工序，最关键的「打箔」要两人面对面，手持重锤，一下一下锤上数万回，才把金打成薄得透光的箔。金箔常用来贴佛像、饰宫殿、描书画。2006 年，南京金箔锻制技艺列入首批国家级非物质文化遗产名录。',
    highlight: '金子是重的，打成箔，一口气就能吹走。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/南京金箔锻制技艺',
  },
  {
    id: 'yanshuiya',
    image: { file: 'cx-duck.jpg', credit: '南京盐水鸭 · 摄影 Suginami · CC0 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:YanShuiYa_product(Nanjing_Salted_Duck).jpg' },
    title: '南京盐水鸭',
    subtitle: '桂花鸭 · 六朝风味',
    category: 'cuisine',
    city: '南京',
    summary:
      '南京人爱鸭，盐水鸭是其中最有名的一道：炒盐腌、清卤复、烘得干、焐得足，成品皮白肉嫩，咸鲜里有一点回甘。相传它的雏形可追到六朝，明清走向成熟；因桂花开的八月前后做出的最肥美，又叫「桂花鸭」。配一碗热的鸭血粉丝汤，是老南京人最家常的一餐。',
    highlight: '「没有一只鸭子能活着走出南京。」——南京人自己说的玩笑。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/南京盐水鸭',
  },
]
