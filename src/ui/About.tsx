import { useEffect } from 'react'
import { useLang } from './lang'

interface Props {
  onBack: () => void
}

// 关于本作：把「怎么做的」如实交代——虚构声明、AI 共创、诚实原则、影像版权、操作方式。
export default function About({ onBack }: Props) {
  const { tr } = useLang()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['Escape', 'ArrowLeft', 'ArrowUp', 'Backspace'].includes(e.key)) {
        e.preventDefault()
        onBack()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])
  return (
    <main className="about">
      <button className="reader-back" onClick={onBack} aria-label={tr('返回')} title={tr('返回')}>←</button>
      <h2>{tr('关于本作')}</h2>

      <p className="about-thesis">
        {tr('故事是虚构的，风物是真的。')}
        <span>{tr('一卷虚构的残画，把真实的江苏一处一处串起来：每一件手艺、每一座城、每一碗饭，都附出处；每一张实拍都标着它到底是什么。')}</span>
      </p>

      <section>
        <h3>{tr('这是什么')}</h3>
        <p>
          {tr('一部以江苏风物为经纬的互动叙事。你是南京一位年轻的古书画修复师，要补全一幅残缺的清代长卷《江左风物图》，沿长江与京杭大运河走遍江苏，每到一处，遇一位守艺人，补一段画，也做出自己的选择。')}
        </p>
      </section>

      <section>
        <h3>{tr('虚构声明')}</h3>
        <p>
          {tr('《江左风物图》、画师顾缃、沈奶奶与沈昭、周师傅、老郑，以及「金陵古籍书画修复所」，均为虚构。文中的非遗项目、地名、史实、风物，取自真实记载，并随文附出处。')}
        </p>
      </section>

      <section>
        <h3>{tr('如何用 AI 共创')}</h3>
        <p>
          {tr('本作由人与 AI 协作完成：框架与叙事编排由 AI 起草、人工定夺；风物事实经 AI 检索核对后落笔并附出处。叙事插画（及金箔示意图）由 MiniMax-M4 编写纯 Canvas 2D 程序化青绿工笔代码离线渲染而成，源码留存于 scripts/art-renderer/，未使用任何 AI 生图模型；实拍影像取自 Wikimedia Commons 并由人工核验许可；背景音乐为江南传统名曲——古琴《醉渔唱晚》的真人演奏录音（Wikimedia Commons，CC BY-SA 3.0），经 ffmpeg 裁切、柔化与响度标准化；翻书声取自公有领域真实录音，点击声由 numpy + scipy 物理建模合成。AI 负责广度与速度，人负责判断与取舍。')}
        </p>
      </section>

      <section>
        <h3>{tr('诚实三原则')}</h3>
        <p>{tr('一、查证不到的，宁缺：找不到可靠出处的说法不写。')}</p>
        <p>{tr('二、署名必须如实：实拍照片注明作者与许可；由代码程序化渲染的插画与示意图一律标明为「程序化代码渲染（非实拍）」。')}</p>
        <p>{tr('三、画与实物分开：插画是故事里的画，实拍与风物笺是现实里的物，两者一望即知。')}</p>
      </section>

      <section>
        <h3>{tr('影像与版权')}</h3>
        <p>
          {tr('实拍影像取自 Wikimedia Commons 的 CC0、公有领域与 CC BY / CC BY-SA 许可作品，作者与许可随图注明，并汇总于 public/covers/CREDITS.md；背景音乐为江南传统名曲古琴《醉渔唱晚》（CC BY-SA 3.0）节选，翻书声取自公有领域真实录音，点击声为本作程序化合成。')}
        </p>
      </section>

      <section>
        <h3>{tr('操作方式')}</h3>
        <p>{tr('空格 / → / ↓ / 点击画面：继续（到选择点会自动替你选一项，方便只想看故事的人）')}</p>
        <p>{tr('← / ↑：回到上一页，退过选择点可以重选（仅本次打开内有效）')}</p>
        <p>{tr('带「笺」角标的词：点开即是一张风物笺，读完关上继续；左上「图」是水脉图，右上可切换简繁、环境声与氛围。')}</p>
      </section>

      <button className="about-back" onClick={onBack}>{tr('返回')}</button>
    </main>
  )
}
