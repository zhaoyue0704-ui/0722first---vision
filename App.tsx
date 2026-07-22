import { useState, type ReactNode } from 'react'
import './App.css'

type Screen =
  | 's1-select' | 's1-plans' | 's2' | 's3' | 's4' | 's4-result' | 's5' | 's5-result' | 's6' | 's6-result' | 's7'
  | 'd1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd5-result'
  | 'c1' | 'm1' | 'm2' | 'm3' | 'm4' | 't1'

const navStudent = [
  ['学习首页', 's1-select'], ['学习计划', 's2'], ['错题补弱', 's6'], ['学习反馈', 's7'],
] as const

const navCenter = [
  ['计划运行', 'm1'], ['群体学情', 'm2'], ['参与学生', 'm3'], ['在线反馈', 'm4'],
] as const

function Button({ children, onClick, variant = 'secondary', disabled = false }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary'; disabled?: boolean }) {
  return <button className={`button ${variant}`} onClick={onClick} disabled={disabled} type="button">{children}</button>
}

function Pill({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'red' | 'amber' | 'green' }) {
  return <span className={`pill ${tone}`}>{children}</span>
}

function StudentShell({ active, children, go, track }: { active: string; children: ReactNode; go: (screen: Screen) => void; track: 'undergraduate' | 'physician' }) {
  const isPhysician = track === 'physician'
  const studentNav = isPhysician
    ? [['学习首页', 'd1'], ['学习计划', 'd2'], ['错题补弱', 'd5'], ['学习反馈', 'd4']] as const
    : navStudent
  const planLabel = isPhysician ? '执业医师资格考试 / 考前系统复习计划' : '本科临床水平测试 / 实习前能力提升计划'
  return <div className="app-shell student-shell">
    <aside className="sidebar">
      <div className="brand">北大医学</div><div className="sub-brand">医学学习管理系统</div>
      <nav>{studentNav.map(([label, screen]) => <button key={label} className={active === label ? 'nav active' : 'nav'} onClick={() => go(screen)}>{label}</button>)}</nav>
    </aside>
    <main className="main"><header className="topbar"><b>{planLabel}</b><span>张华</span></header>{children}</main>
  </div>
}

function CenterShell({ active, children, go }: { active: string; children: ReactNode; go: (screen: Screen) => void }) {
  return <div className="center-shell">
    <header className="center-top"><div><b className="brand-inline">北大医学</b><b>中心运营</b></div><nav>{navCenter.map(([label, screen]) => <button key={label} className={active === label ? 'top-nav active' : 'top-nav'} onClick={() => go(screen)}>{label}</button>)}</nav><b>中心管理员</b></header>
    <main className="center-main">{children}</main>
  </div>
}

function PageTitle({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return <div className="page-title"><div><h1>{title}</h1>{description && <p className="muted">{description}</p>}</div>{actions && <div className="title-actions">{actions}</div>}</div>
}

const taskRows = [
  ['第 1 阶段', '基础回顾', '已开放', '126 人次', '104 条', '--'],
  ['第 2 阶段', '病例练习', '已开放', '118 人次', '92 条', '--'],
  ['第 3 阶段', '阶段测验与建议补弱', '已开放', '104 人次', '64 条', '38 人次'],
]

function App() {
  const [screen, setScreen] = useState<Screen>('s1-select')
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [centerStatus, setCenterStatus] = useState(0)
  const [practiceCompleted, setPracticeCompleted] = useState(false)
  const [physicianSystemCompleted, setPhysicianSystemCompleted] = useState(false)
  const [physicianRetestCompleted, setPhysicianRetestCompleted] = useState(false)
  const [m3Open, setM3Open] = useState(true)
  const [stageFilter, setStageFilter] = useState('全部阶段')

  const go = (next: Screen) => { setScreen(next); window.scrollTo(0, 0) }
  const student = (active: string, content: ReactNode) => <StudentShell active={active} go={go} track={screen.startsWith('d') ? 'physician' : 'undergraduate'}>{content}</StudentShell>

  if (screen === 's1-select') return <div className="choice-page"><div className="choice-brand">北大医学 <span>医学学习管理系统</span></div><section className="choice-content"><p className="eyebrow">选择学习目标</p><h1>开始你的医学学习计划</h1><p className="muted">选择考试目标后，查看该目标下已发布的中心学习计划。</p><div className="choice-grid"><button className="choice-card" onClick={() => go('s1-plans')}><h2>本科临床水平测试</h2><p>实习前能力提升计划、病例训练与阶段学习反馈。</p><span>进入本科临床水平测试</span></button><button className="choice-card" onClick={() => go('d1')}><h2>执业医师资格考试</h2><p>考前系统复习、综合模考与优先补弱。</p><span>进入执医备考计划</span></button></div><div className="prototype-entry"><span>原型演示入口</span><Button onClick={() => go('c1')}>中心计划发布</Button><Button onClick={() => go('m1')}>中心运营</Button><Button onClick={() => go('t1')}>教师轻量查看</Button></div></section></div>

  if (screen === 's1-plans') return student('学习首页', <section className="page"><PageTitle title="本科临床水平测试" description="选择已发布的中心学习计划" actions={<Button onClick={() => go('s1-select')}>切换考试目标</Button>} />{centerStatus === 3 ? <><div className="plan-card"><div><Pill tone="red">已发布</Pill><h2>实习前能力提升计划</h2><p>3 个阶段 · 病例练习、阶段测验与建议补弱</p></div><Button variant="primary" onClick={() => go('s2')}>查看计划</Button></div><p className="page-note">点击“查看计划”，了解计划阶段、推荐任务与学习安排。</p></> : <div className="card empty-state"><h2>该考试目标下暂无已发布计划</h2><p>当前暂无可参与的中心学习计划，可切换考试目标查看其他已发布计划。</p><Button onClick={() => go('s1-select')}>切换考试目标</Button></div>}</section>)

  if (screen === 's2') return student('学习计划', <section className="page"><PageTitle title="实习前能力提升计划" description="本科临床水平测试 / 当前为第 3 阶段" /><div className="two-col"><div className="card"><h2>阶段安排</h2><ol className="timeline"><li>第 1 阶段：基础回顾</li><li>第 2 阶段：呼吸系统基础</li><li className="current">第 3 阶段：病例训练、阶段测验与建议补弱</li></ol></div><div className="card"><h2>当前阶段任务</h2><p>大叶性肺炎病例训练 <Pill tone={practiceCompleted ? 'green' : 'red'}>{practiceCompleted ? '已完成' : '当前可开始'}</Pill></p><p>呼吸系统阶段测验 <Pill tone={practiceCompleted ? 'red' : 'neutral'}>{practiceCompleted ? '当前可开始' : '病例练习完成后可开始'}</Pill></p><Button variant="primary" onClick={() => go(practiceCompleted ? 's5' : 's3')}>{practiceCompleted ? '开始阶段测验' : '查看当前任务'}</Button></div></div></section>)

  if (screen === 's3') return student('学习计划', <section className="page"><PageTitle title={practiceCompleted ? '呼吸系统阶段测验' : '大叶性肺炎病例训练'} description="本科临床水平测试 / 实习前能力提升计划 / 第 3 阶段" /><div className="task-layout"><div className="card"><h2>任务顺序</h2><p>1. 病例练习 <Pill tone={practiceCompleted ? 'green' : 'red'}>{practiceCompleted ? '已完成' : '推荐完成'}</Pill></p><p><b>2. 阶段测验</b> {practiceCompleted && <Pill tone="red">当前可开始</Pill>}</p><p>3. 建议补弱与复测</p></div><div className="card task-brief">{practiceCompleted ? <><Pill tone="red">当前可开始</Pill><h2>阶段测验任务简报</h2><p>题量：10 题 · 统一交卷后查看学习反馈。</p><p>完成病例练习后，可自主进入本阶段测验。</p><p>交卷前不展示答案、解析或补弱建议。</p><Button variant="primary" onClick={() => go('s5')}>开始阶段测验</Button></> : <><Pill tone="red">推荐完成</Pill><h2>病例训练任务简报</h2><p>题量：10 题 · 可暂停续答</p><p>学习目标：围绕病例信息完成诊断依据和检查选择判断。</p><p>提交后提供人工审核解析。</p><Button variant="primary" onClick={() => go('s4')}>开始练习</Button></>}</div></div></section>)

  if (screen === 's4') return student('学习计划', <section className="page focus"><PageTitle title="病例练习" description="第 3 阶段 / 大叶性肺炎病例训练" /><div className="answer-layout"><div className="card question"><p className="eyebrow">病例演示题</p><h2>患者发热、咳嗽，结合病例资料应优先考虑哪项检查？</h2>{['A. 选项一', 'B. 选项二', 'C. 选项三', 'D. 选项四'].map(option => <button key={option} className={selectedAnswer === option ? 'answer selected' : 'answer'} onClick={() => setSelectedAnswer(option)}>{option}</button>)}<p className="muted">提交前可以修改已选答案。</p></div><aside className="card"><h2>任务进度</h2><p>已答：1 / 10</p><p>标记本题</p></aside></div><div className="bottom-actions"><Button variant="primary" onClick={() => { setPracticeCompleted(true); go('s4-result') }}>提交练习</Button><Button>上一题</Button><Button>下一题</Button></div></section>)

  if (screen === 's4-result') return student('学习计划', <section className="page"><PageTitle title="病例练习已完成" description="本次练习已记录，人工审核解析可供回看。" /><div className="card result-card"><Pill tone="green">已完成</Pill><h2>阶段测验现可开始</h2><p>已完成病例练习后，可自主进入呼吸系统阶段测验。</p><Button variant="primary" onClick={() => go('s5')}>开始阶段测验</Button></div></section>)

  if (screen === 's5') return student('学习计划', <section className="page focus"><PageTitle title="呼吸系统阶段测验" description="本次剩余作答时间：18:32 · 保存状态：已保存" /><div className="answer-layout"><div className="card question"><p className="eyebrow">阶段测验演示题</p><h2>根据病例信息，以下哪项判断更符合诊断依据？</h2>{['A. 选项一', 'B. 选项二', 'C. 选项三', 'D. 选项四'].map(option => <button key={option} className="answer">{option}</button>)}<p className="muted">交卷前不展示答案、解析或补弱建议。</p></div><aside className="card"><h2>题号导航</h2><p>已答：1 题</p><p>未答：9 题</p><p>收起题号栏</p></aside></div><div className="bottom-actions"><Button variant="primary" onClick={() => go('s5-result')}>交卷</Button></div></section>)

  if (screen === 's5-result') return student('学习反馈', <section className="page"><PageTitle title="本次阶段测验已完成" description="结果基于本次测验记录，仅供后续学习参考。" /><div className="two-col"><div className="card"><h2>本次阶段表现</h2><p>10 题 · 正确率 70% · 用时 16 分钟</p><p>关联知识点：诊断依据、检查选择</p></div><div className="card"><h2>建议补弱</h2><p>相关题量：5 题</p><p>错误题数：3 题</p><Button variant="primary" onClick={() => go('s6')}>开始建议补弱复测</Button></div></div></section>)

  if (screen === 's6') return student('错题补弱', <section className="page"><PageTitle title="建议补弱：诊断依据与检查选择" description="基于本阶段测验的相关题目表现，提供同源知识点的建议复测。" /><div className="two-col"><div className="card"><Pill tone="amber">建议补弱</Pill><h2>补弱依据</h2><p>相关题量：5 题</p><p>错误题数：3 题</p><p>知识点：诊断依据 / 检查选择</p><p>原题摘要：围绕典型临床表现的病例判断题。</p><Button>查看人工审核解析</Button></div><div className="card"><Pill tone="amber">建议完成</Pill><h2>建议复测任务</h2><p>2 道同源知识点、不同题干的人工审核相似题。</p><Button variant="primary" onClick={() => go('s6-result')}>开始建议复测</Button><div className="inline-actions"><Button>稍后处理</Button><Button onClick={() => go('s2')}>返回学习计划</Button></div></div></div></section>)

  if (screen === 's6-result') return student('错题补弱', <section className="page"><div className="completion"><Pill tone="green">已完成</Pill><h1>建议复测已完成</h1><h2>2 / 2 题已完成</h2><p className="muted">本次复测完成情况已记录，可在学习反馈中查看。</p><Pill tone="amber">仍建议巩固</Pill><div className="bottom-actions centered"><Button variant="primary" onClick={() => go('s7')}>查看学习反馈</Button><Button onClick={() => go('s2')}>返回学习计划</Button><Button>查看人工审核解析</Button></div></div></section>)

  if (screen === 's7') return student('学习反馈', <section className="page"><PageTitle title="学习反馈" description="本科临床水平测试 / 实习前能力提升计划" actions={<Button variant="primary" onClick={() => go('s3')}>继续推荐任务</Button>} /><div className="overview"><div><p className="eyebrow">第 3 阶段</p><h2>个人计划进度：6 / 9 项推荐任务已完成</h2></div><p>下一项推荐任务：呼吸系统综合病例训练</p></div><div className="two-col"><div className="card"><h2>任务参与与学习情况</h2><p>已完成推荐任务：6 项</p><p>练习情况：4 次练习已完成</p><p>阶段测验：10 题，正确率 70%</p><p>错题情况：3 题可查看人工审核解析</p></div><div className="card warm"><h2>建议补弱</h2><p>诊断依据与检查选择</p><p>本次建议复测：2 / 2 已完成</p><Pill tone="amber">仍建议巩固</Pill><p className="muted">结果基于当前练习与测验记录，仅供后续学习参考。</p></div></div><div className="card history"><h2>学习历史</h2><div className="tabs"><b>练习</b><b className="active-tab">阶段测验</b><b>建议补弱与复测</b></div><p><b>呼吸系统阶段测验</b>　完成时间：2026-07-22　题量：10 题　正确率：70%</p></div></section>)

  if (screen === 'd1') return student('学习首页', <section className="page"><PageTitle title="考前系统复习计划" description="当前复习阶段：呼吸系统与综合病例 · 个人计划进度：6 / 9 项推荐任务已完成" actions={<Button variant="primary" onClick={() => go('d2')}>继续推荐任务</Button>} /><p className="next-task">下一项推荐任务：{physicianSystemCompleted ? '综合模考' : '呼吸系统高频系统专项'}</p><div className="two-col"><div className="card"><h2>考前任务</h2><p>呼吸系统高频系统专项 <Pill tone={physicianSystemCompleted ? 'green' : 'red'}>{physicianSystemCompleted ? '已完成' : '当前可开始'}</Pill></p><p>呼吸系统综合病例 <Pill>建议完成</Pill></p><p>综合模考 <Pill tone={physicianSystemCompleted ? 'red' : 'neutral'}>{physicianSystemCompleted ? '当前可开始' : '完成前序任务后可开始'}</Pill></p></div><div className="card"><h2>最近一次综合模考</h2><p>已完成题量：10 题</p><p>正确率：70%</p><p>本次优先补弱：诊断依据与检查选择</p><p className="muted">数据基于当前模考记录，仅供后续复习参考。</p></div></div></section>)

  if (screen === 'd2') return student('学习计划', <section className="page"><PageTitle title="呼吸系统高频系统专项" description="执业医师资格考试 / 考前系统复习计划 / 呼吸系统 / 系统专项" /><div className="two-col"><div className="card"><h2>任务简报</h2><p>覆盖范围：呼吸系统</p><p>题量：10 题</p><p>本轮复习重点：诊断依据与检查选择</p></div><div className="card"><h2>任务顺序</h2><p>1. 呼吸系统高频系统专项 {physicianSystemCompleted && <Pill tone="green">已完成</Pill>}</p><p>2. 呼吸系统综合病例</p><p><b>3. 综合模考</b> {physicianSystemCompleted && <Pill tone="red">当前可开始</Pill>}</p>{physicianSystemCompleted ? <Button variant="primary" onClick={() => go('d3')}>开始综合模考</Button> : <Button variant="primary" onClick={() => setPhysicianSystemCompleted(true)}>完成系统专项</Button>}</div></div><div className="card related"><h2>{physicianSystemCompleted ? '综合模考已开放' : '关联综合病例任务'}</h2><p>{physicianSystemCompleted ? '系统专项已完成，可自主进入综合模考。' : '呼吸系统综合病例 · 系统专项完成后建议进入'}</p><Pill>{physicianSystemCompleted ? '当前可开始' : '建议完成'}</Pill></div></section>)

  if (screen === 'd3') return student('学习计划', <section className="page focus"><PageTitle title="综合模考" description="执业医师资格考试 / 考前系统复习计划 / 综合模考 · 本次剩余作答时间：18:32 · 已保存" /><div className="answer-layout"><div className="card question"><h2>综合病例题干</h2>{['A. 选项一', 'B. 选项二', 'C. 选项三', 'D. 选项四'].map(option => <button key={option} className="answer">{option}</button>)}</div><aside className="card"><h2>题号导航</h2><p>已答：1 题</p><p>未答：9 题</p><p>收起题号栏</p></aside></div><div className="bottom-actions"><Button variant="primary" onClick={() => go('d4')}>交卷</Button><Button>上一题</Button><Button>下一题</Button></div></section>)

  if (screen === 'd4') return student('学习反馈', <section className="page"><PageTitle title="本次综合模考学习反馈" description="结果基于本次模考记录，仅供后续复习参考。" actions={physicianRetestCompleted ? <Button variant="primary" onClick={() => go('d1')}>继续考前系统复习</Button> : undefined} /><div className="two-col"><div className="card"><h2>本次系统表现</h2><p>呼吸系统：相关题量 4 题，正确率 75%</p><p>循环系统：相关题量 3 题，正确题数 2 题</p><p>消化系统：相关题量 3 题，正确题数 2 题</p></div><div className="card"><h2>{physicianRetestCompleted ? '专项复测状态' : '考前优先补弱'}</h2>{physicianRetestCompleted ? <><p>诊断依据与检查选择</p><p>专项复测：3 / 3 已完成</p><Pill tone="amber">仍建议巩固</Pill><p className="muted">复测记录仅供后续复习参考，不作能力或风险判断。</p></> : <><p>诊断依据与检查选择</p><p>相关题量：5 题 · 错误题数：3 题</p><Button variant="primary" onClick={() => go('d5')}>开始考前优先补弱</Button></>}</div></div><div className="card related"><h2>本次错题与人工审核解析</h2><p>错题摘要 01：诊断依据判断　　查看人工审核解析</p><p>错题摘要 02：检查选择判断　　查看人工审核解析</p></div></section>)

  if (screen === 'd5') return student('错题补弱', <section className="page"><PageTitle title="考前优先补弱" description="基于本次综合模考记录，建议优先复习以下相关知识点。" /><div className="two-col"><div className="card"><h2>补弱依据</h2><p>诊断依据与检查选择</p><p>相关题量：5 题</p><p>错误题数：3 题</p><p>关联系统和知识点：呼吸系统 / 诊断依据 / 检查选择</p><p>原题摘要 · 查看人工审核解析</p></div><div className="card"><h2>专项复测</h2><p>2 至 3 道同源知识点、不同题干的人工审核相似题</p><Pill>建议完成</Pill><div className="bottom-actions"><Button variant="primary" onClick={() => { setPhysicianRetestCompleted(true); go('d5-result') }}>开始专项复测</Button><Button>稍后处理</Button><Button onClick={() => go('d4')}>返回学习反馈</Button></div></div></div></section>)

  if (screen === 'd5-result') return student('错题补弱', <section className="page"><div className="completion"><h1>专项复测已完成</h1><h2>3 / 3 题已完成</h2><div className="two-col"><div className="card"><h2>复测状态</h2><p>已完成</p><Pill tone="amber">仍建议巩固</Pill></div><div className="card"><h2>后续操作</h2><p>可在本次综合模考学习反馈中查看复测记录。</p><p>可查看人工审核解析。</p></div></div><div className="bottom-actions centered"><Button variant="primary" onClick={() => go('d4')}>查看学习反馈</Button><Button onClick={() => go('d1')}>继续考前系统复习</Button></div></div></section>)

  if (screen === 'c1') return <CenterShell active="" go={go}><section><PageTitle title="中心学习计划创建、审核与发布" description={['配置尚未完整，可继续编辑后提交审核。', '已于 2026-07-22 提交审核，等待整体审核结果。', '发布前校验已通过，可向对应考试目标学生发布。', '已于 2026-07-22 发布，已向本科临床水平测试目标下全体学生开放。'][centerStatus]} /><div className="steps">{['草稿', '待审核', '审核通过', '已发布'].map((label, index) => <span key={label} className={index === centerStatus ? 'step active' : 'step'}>{label}</span>)}</div><div className="center-workspace"><div className="card"><h2>实习前能力提升计划</h2><p>本科临床水平测试</p><p>第 1 阶段：基础回顾</p><p>第 2 阶段：呼吸系统基础</p><p className="current-line">第 3 阶段：病例训练、阶段测验与建议补弱</p></div><div className="card"><h2>第 3 阶段：病例训练与测验配置</h2><p>病例练习：大叶性肺炎病例训练</p><p>阶段测验：病例练习完成后可开始</p><p>建议补弱复测：满足建议条件时生成</p></div><div className="card"><h2>发布前校验</h2>{['题目', '标准答案', '人工审核解析', '大纲/知识点/病例环节标签', '反馈规则'].map(item => <p key={item}>{item}<span className={centerStatus >= 2 ? 'pass' : 'pending'}>{centerStatus >= 2 ? '已通过' : '待整体审核'}</span></p>)}</div></div><div className="bottom-actions"><Button onClick={() => setCenterStatus(Math.max(0, centerStatus - 1))}>返回</Button>{centerStatus === 0 && <Button variant="primary" onClick={() => setCenterStatus(1)}>提交审核</Button>}{centerStatus === 1 && <><Button disabled>已提交审核</Button><Button onClick={() => setCenterStatus(2)}>原型演示：模拟审核通过</Button></>}{centerStatus === 2 && <Button variant="primary" onClick={() => setCenterStatus(3)}>发布计划</Button>}{centerStatus === 3 && <Button variant="primary" onClick={() => go('s1-plans')}>查看学生端</Button>}</div></section></CenterShell>

  if (screen === 'm1') return <CenterShell active="计划运行" go={go}><section><PageTitle title="计划运行情况" description="实习前能力提升计划 · 本科临床水平测试 · 已发布 · 数据更新时间：2026-07-22 · 仅基于已参与该计划的学生学习记录" /><div className="metrics">{[['开始学习人数','126 人'],['推荐任务参与人次','348 人次'],['推荐任务完成记录','260 条'],['建议补弱复测参与人次','38 人次']].map(([name,value]) => <div className="metric" key={name}><p>{name}</p><h2>{value}</h2></div>)}</div><div className="card table-card"><h2>阶段任务运行记录</h2><table><thead><tr>{['阶段','任务','开放状态','参与记录','完成记录','补弱复测参与'].map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{taskRows.map(row => <tr key={row[0]}>{row.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div><div className="bottom-actions"><Button variant="primary" onClick={() => go('m2')}>查看群体学情</Button><Button onClick={() => go('m3')}>查看参与学生记录</Button></div></section></CenterShell>

  if (screen === 'm2') return <CenterShell active="群体学情" go={go}><section><PageTitle title="群体学情" description="实习前能力提升计划 · 本科临床水平测试 · 参与记录量：348 条 · 数据更新时间：2026-07-22 · 仅基于已参与学生的学习记录" actions={<><Button onClick={() => setStageFilter(stageFilter === '全部阶段' ? '第 3 阶段' : '全部阶段')}>{stageFilter}</Button><Button>全部任务</Button></>} /><div className="three-col"><div className="card"><h2>高频关联知识点</h2><p>诊断依据　<Pill>关联记录</Pill></p><p>检查选择　<Pill>关联记录</Pill></p><p>病例判断　<Pill>关联记录</Pill></p></div><div className="card"><h2>典型错题</h2><p><b>错题摘要 01：诊断依据判断</b></p><p>关联第 3 阶段 · 诊断依据 / 检查选择</p><p>查看人工审核解析</p><p><b>错题摘要 02：检查选择判断</b></p><p>查看人工审核解析</p></div><div className="card"><h2>错误选项分布</h2>{[['选项 A',42],['选项 B',28],['选项 C',18],['选项 D',12]].map(([label,value]) => <div className="bar-row" key={String(label)}><span>{label}</span><i><b style={{width: `${value}%`}} /></i><span>{value}%</span></div>)}</div></div><p className="page-note">仅供后续教学与任务优化参考。</p></section></CenterShell>

  if (screen === 'm3') return <CenterShell active="参与学生" go={go}><section><PageTitle title="参与学生名单与个人记录" description="实习前能力提升计划 · 仅展示已参与该计划的学生学习记录" actions={<><Button>全部阶段</Button><Button>全部任务</Button></>} /><div className="drawer-layout"><div className="card"><h2>参与学生名单</h2>{[['张** / 2023****','第 3 阶段 · 阶段测验 · 已参与任务 6 项 · 建议补弱复测 1 次'],['李** / 2023****','第 2 阶段 · 病例训练 · 已参与任务 4 项'],['王** / 2023****','第 3 阶段 · 复测 · 已参与任务 7 项 · 复测 1 次']].map(([name,detail]) => <div className="student-row" key={name}><div><b>{name}</b><p>{detail}</p></div><button className="text-button" onClick={() => setM3Open(true)}>查看个人记录</button></div>)}</div>{m3Open && <aside className="card drawer"><h2>个人记录 · 张**</h2><p>实习前能力提升计划 · 第 3 阶段</p><p>练习：2 次 · 阶段测验：1 次 · 综合模考：--</p><p>建议补弱与复测：1 次参与记录</p><p>查看人工审核解析</p><Button onClick={() => setM3Open(false)}>关闭</Button></aside>}</div></section></CenterShell>

  if (screen === 'm4') return <CenterShell active="在线反馈" go={go}><section><PageTitle title="在线学情反馈" description="实习前能力提升计划 · 本科临床水平测试 · 当前阶段：第 3 阶段 · 数据更新时间：2026-07-22 · 仅基于已参与学生的学习记录" /><div className="three-col"><div className="card"><h2>参与与完成情况</h2><p>开始学习人数：126 人</p><p>任务参与记录：348 人次</p><p>任务完成记录：260 条</p><p>补弱复测参与记录：38 人次</p></div><div className="card"><h2>群体学习现象</h2><p>高频关联知识点：诊断依据</p><p>高频关联知识点：检查选择</p><p>涉及第 3 阶段：阶段测验与建议补弱</p></div><div className="card"><h2>典型错题与人工审核解析</h2><p>题目摘要：检查选择判断</p><p>聚合错误选项信息：选项 B 占比 42%</p><p>查看人工审核解析</p></div></div><div className="card related"><h2>讲评参考</h2><p>仅供后续讲评、任务优化或学生沟通参考，不自动生成教学结论或强制安排。</p></div><div className="bottom-actions"><Button variant="primary" onClick={() => go('m3')}>查看参与学生记录</Button><Button onClick={() => go('t1')}>查看教师轻量版</Button></div></section></CenterShell>

  return <div className="teacher-shell"><header><b className="brand-inline">北大医学</b><b>教师轻量查看</b><span>只读</span></header><section className="teacher-page"><PageTitle title="教师轻量查看" description="教师查看 / 实习前能力提升计划 / 当前阶段：第 3 阶段 / 数据更新时间：2026-07-22 / 只读" /><p className="muted">仅供后续讲评与学生沟通参考。</p><div className="two-col"><div className="card"><h2>本次讲评参考</h2><p>高频关联知识点：诊断依据、检查选择</p><p>典型错题摘要：检查选择判断</p><p>关联任务与阶段：第 3 阶段 / 阶段测验</p><p>查看人工审核解析</p></div><div className="card"><h2>参与学生</h2>{['张** / 2023****','李** / 2023****','王** / 2023****'].map((name, index) => <div className="student-row" key={name}><div><b>{name}</b><p>{index === 0 ? '阶段测验 · 已参与任务 6 项 · 建议补弱复测 1 次' : '病例训练 · 已参与任务记录'}</p></div><span>查看学习记录</span></div>)}</div></div><div className="bottom-actions"><Button variant="primary" onClick={() => go('m4')}>查看完整在线学情反馈</Button></div></section></div>
}

export default App
