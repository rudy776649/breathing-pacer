# 呼吸节拍器 · Breathing Pacer

**在线使用 / Try it:** 中文 https://rudy776649.github.io/breathing-pacer/ · English https://rudy776649.github.io/breathing-pacer/en/

---

## 中文

跟着圆圈呼吸：变大时吸气，变小时呼气。

- **逐步降频**：设好起始频率和目标频率，前 60% 的时间慢慢降速，之后保持。不用一下子硬压到很慢。
- **预设**：共振呼吸（吸 4 呼 6，默认）、从现在慢慢降（14→8）、轻松入门（10 次/分）、延长呼气。
- 可以调呼气占比、呼气后停顿、练习时长，默认开启换气提示音。
- 练习时保持屏幕常亮（浏览器支持的话）。
- 支持深色模式，手机和电脑都能用。
- 纯静态页面，没有依赖，不收集任何数据。设置只保存在你自己的浏览器里。

> 这个工具只用于放松和呼吸练习，不能代替医疗建议。如果你静息时也胸闷、气短、心慌，请先去看医生。

## English

Breathe with the circle: in as it grows, out as it shrinks.

- **Gradual slow-down**: set a starting and a target rate. The pace eases down over the first 60% of the session, then holds.
- **Presets**: resonance breathing (4 in, 6 out; default), ease down (14→8), easy start (10/min), long exhale.
- Adjustable exhale share, rest after exhale, and session length. Soft chime on by default.
- Keeps the screen awake while running (where the browser supports it).
- Dark mode, works on phone and desktop.
- Plain static page, no dependencies, no data collected. Settings stay in your browser.

> For relaxation and breathing practice only; not medical advice. If you feel short of breath, chest tightness or palpitations at rest, see a doctor first.

## 关于呼吸 / About breathing

### 中文

- **呼吸主要靠膈肌。** 安静时约 70–80% 的吸气靠它，正确吸气时下肋和肚子会向四周扩张。压力大、久坐含胸时，颈肩肌肉会代劳，呼吸变得浅而快，还会带来肩颈酸痛和疲劳。
- **累和喘，常常不是缺氧。** 健康人安静时血氧本来就有 95–99%。更常见的是**呼吸过度**，把 CO₂ 排得太低，导致头晕、注意力差，组织反而拿不到氧（波尔效应），手麻，越喘越觉得空气不够。
- **慢而稳，比快而浅更有效。** 每口气约 150 ml 到不了肺泡。同样是每分钟 6 升：24 次 × 250 ml 只有 2.4 升到达肺泡，6 次 × 1 升有 5.1 升。
- **呼气是刹车。** 吸气时心跳加快，呼气时变慢。呼气比吸气长，身体更容易平静下来。每分钟 6 次左右是共振呼吸，心率起伏最大。
- **怎么放慢：** 先拉长呼气；呼完留一个自然停顿；吸气轻，不要深；一步一步降频；跟着外部节拍。
- **注意力：** 放在下肋和肚子，不要盯着喉咙；只在练习时控制；不舒服就停，把注意力移到脚上，或者起来走一走。
- **先看医生的情况：** 静息时也胸闷、气短、心慌；爬楼明显比以前喘；焦虑、失眠持续超过两周。

### English

- **The diaphragm does most of the work.** It does about 70–80% of the work of breathing in at rest; a good inhale widens the lower ribs and belly. Under stress or slouching, neck and shoulder muscles take over, breathing gets shallow and fast, and you get neck and shoulder tension and fatigue.
- **Feeling tired and breathless is rarely a lack of oxygen.** Resting blood oxygen is already 95–99%. **Over-breathing** is more common: CO₂ drops too low, causing dizziness, brain fog, less oxygen released to tissues (the Bohr effect), tingling, and air hunger.
- **Slow and steady beats fast and shallow.** About 150 ml of each breath never reaches the air sacs. At 6 L/min, 24 × 250 ml delivers 2.4 L to the air sacs; 6 × 1 L delivers 5.1 L.
- **Breathing out is the brake.** Heart rate rises on the inhale and falls on the exhale. A longer exhale helps you settle. Around 6 breaths/min is resonance breathing, where that swing is largest.
- **How to slow down:** lengthen the exhale first, pause after it, breathe in lightly rather than deeply, lower the rate step by step, and follow an external pace.
- **Attention:** keep it on the lower ribs and belly, not the throat. Control your breathing only during practice. If you feel worse, stop, notice your feet on the floor, or go for a walk.
- **See a doctor first** if you have breathlessness, chest tightness or palpitations at rest, are much more winded on stairs than before, or have anxiety or poor sleep lasting over two weeks.

## 本地运行 / Run locally

```bash
python3 -m http.server 8000
```

然后打开 / then open http://localhost:8000

## License

MIT
