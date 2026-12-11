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
  {
    id: 'suxiu',
    image: { file: 'cx-suxiu.jpg', credit: '清雍正朝袍（苏州织造局绣制）· 摄影 Daderot · 公有领域 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Court_robe_with_dragons_and_clouds,_China,_embroidery_by_Imperial_Silk_Manufactory,_Suzhou,_tailoring_by_Imperial_Workshop,_Beijing,_Yongzheng_period,_1723-1735_AD,_silk_-_Peabody_Essex_Museum_-_DSC07916.jpg' },
    title: '苏绣',
    subtitle: '劈丝 · 以针代笔 · 国家级非遗',
    category: 'craft',
    city: '苏州',
    summary:
      '苏绣是苏州的刺绣，四大名绣之首。它的绝技在「劈丝」：一根蚕丝线，可以劈成二缕、四缕、十六缕，细到在灯下几乎看不见线，只看得见光。线越细，针脚越藏得住，一幅绣品要绣娘一针一针走上半年。行内评绣看六个字——平、齐、和、光、顺、匀：针脚平，边缘齐，色温和，光泽亮，丝路顺，疏密匀。2006 年，苏绣列入第一批国家级非物质文化遗产名录。',
    highlight: '画师落一笔，绣娘要走上十几针。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/苏绣',
  },
  {
    id: 'suzhou-yuanlin',
    image: { file: 'cx-yuanlin.jpg', credit: '网师园 · 摄影 xiquinhosilva · CC BY 2.0 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Master_of_the_Nets_Garden_(53682394088).jpg' },
    title: '苏州古典园林',
    subtitle: '咫尺之内 · 再造乾坤 · 世界文化遗产',
    category: 'architecture',
    city: '苏州',
    summary:
      '苏州的园子不大，绕一圈不过一刻钟，却把整座山水收在半亩地里：叠石理水，栽花木，筑亭台，再用一道花窗、一段回廊把远处的景「借」进来。漏窗是园子的眼睛，冰裂纹、海棠纹、如意纹，窗一换，景就换了一副样子。太湖石讲「瘦、皱、透、漏」，水池讲「藏」，看着浅，其实深。1997 年、2000 年，拙政园、留园、网师园、沧浪亭等九座园林分两批列入《世界遗产名录》。',
    highlight: '园子的大小不在地，在心里。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/苏州古典园林',
  },
  {
    id: 'songjin',
    image: { file: 'cx-songjin.webp', credit: '苏州宋锦与姑苏雕版案头 · 程序化青绿工笔代码渲染（非实拍）· 本作插画' },
    title: '苏州宋锦',
    subtitle: '锦绣之冠 · 人类非遗',
    category: 'craft',
    city: '苏州',
    summary:
      '宋锦是苏州的织锦，因纹样典雅、质地细腻，被称作「锦绣之冠」。它的花纹多取规矩的几何骨架——龟背纹、卍字纹、锁子纹，格子套格子，繁而不乱；配色沉静，不抢不跳。古来装裱名贵书画，最讲究用宋锦做包首和隔水：它衬得住画，也不夺画的色。2006 年，宋锦织造技艺列入国家级非物质文化遗产名录；2009 年，随「中国蚕桑丝织技艺」列入人类非遗代表作名录。',
    highlight: '最好的料子，是让人忘了它存在的料子。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/宋锦',
  },
  {
    id: 'taohuawu',
    image: { file: 'cx-taohuawu.jpg', credit: '清晚期桃花坞木版年画《武松血溅鸳鸯楼》· 公有领域 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:%E6%B8%85%E6%99%9A%E6%9C%9F%E6%A1%83%E8%8A%B1%E5%9D%9E%E6%9C%A8%E7%89%88%E5%B9%B4%E7%94%BB_%E6%AD%A6%E6%9D%BE%E8%A1%80%E6%BA%85%E9%B8%B3%E9%B8%AF%E6%A5%BC.jpg' },
    title: '桃花坞木版年画',
    subtitle: '南桃北柳 · 姑苏版 · 国家级非遗',
    category: 'craft',
    city: '苏州',
    summary:
      '桃花坞木版年画是苏州的年画，与天津杨柳青并称「南桃北柳」。刻版用梨木，线条要刻得细而挺；印的时候一色一块版，套印上去，少则五六版，多则十几版，颜色才能一层层叠出来。鼎盛时期它有一个更响的名字——「姑苏版」，画面饱满，套色浓烈，过年时贴满一墙。2006 年，桃花坞木版年画列入第一批国家级非物质文化遗产名录。',
    highlight: '雕版是冷的，印出来的年却是热的。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/桃花坞木版年画',
  },
  {
    id: 'kunqu',
    image: { file: 'cx-kunqu.jpg', credit: '昆曲演出（苏州）· 摄影 Hugh Llewelyn · CC BY-SA 2.0 · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Kunqu_Opera,_Suzhou_(50652659992).jpg' },
    title: '昆曲',
    subtitle: '水磨腔 · 百戏之祖 · 人类非遗',
    category: 'opera',
    city: '苏州',
    summary:
      '昆曲发源于昆山，元末的昆山腔到明代被魏良辅革新成「水磨腔」：字要咬得细，腔要转得慢，一字三转，像把声音放在水里磨过一遍，所以叫水磨。它不用大锣大鼓，主奏是一管曲笛，台上一个人唱，整条巷子都跟着静下来。后来的京剧、越剧、川剧等许多剧种都从它身上取过东西，故称「百戏之祖」。2001 年，昆曲入选首批人类口头和非物质遗产代表作。',
    highlight: '慢，不是拖，是舍不得。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/昆曲',
  },
]
