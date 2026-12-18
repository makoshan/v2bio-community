---
weekly-press: true
title: "手指还没动，前臂先放电：开源 16 路肌电手环 OpenEMG 与 OpenClaw Shenzhen Meetup 实录"
description: "OpenEMG 16-channel wireless sEMG wristband field report from OpenClaw Shenzhen Meetup: 77-second documentary video, neuromotor principles, Codabench #7/164 results, and full-stack open hardware."
created: 2026-12-08
modified: 2026-12-08
status: finished
confidence: highly likely
importance: 8
css-extension: dropcaps-not
weekly-number: "FIELD 009"
weekly-cover: "/press/weekly-openemg-shenzhen-meetup.webp"
...

<!-- allow: Nature, Science -->

<div class="abstract">
> 带着从电路板、结构、固件到端侧模型全栈自研的开源 16 路无线表面肌电（sEMG）手环 [OpenEMG](https://openemg.org){.link-live-not .extract-not}，来到 OpenClaw Shenzhen Meetup 现场分享。本文同步收录 77 秒现场与原理短片、手腕肌电的七条神经运动机制、Codabench 全球肌电大赛第 7 名（164 队）实测结果，以及下一代 8 通道做薄与眼镜眼电/脑电融合路线。
</div>

**开源硬件实录 009**　[OpenEMG 官网](https://openemg.org){.link-live-not .extract-not}　[GitHub 开源仓库](https://github.com/makoshan/OpenEMG){.link-live-not .extract-not}　[De Luca 1997](/weekly/deluca-1997/)　[SENIAM 2000](/weekly/seniam-2000/)　[Meta 科学家访谈](/weekly/meta-neuromotor-podcast-77/)

```{=html}
<div class="podcast-player podcast-video">
  <p><strong>现场与原理短片</strong>（01:17）</p>
  <video controls preload="metadata" playsinline poster="/press/openemg-shenzhen-meetup-fig01-stage.jpg" src="/press/openemg-shenzhen-meetup-202612.mp4">
    你的浏览器不支持视频播放，请直接下载 <a href="/press/openemg-shenzhen-meetup-202612.mp4">MP4 视频文件</a>。
  </video>
</div>
```

# 一、核心参数与实测边界 {#overview}

| 维度 | 当前实测与开源状态 | 未解决边界与后续方向 |
| :--- | :--- | :--- |
| **硬件形态** | 16 路无线表面肌电手环，机身厚 9.7 mm，34 颗镀金干电极，全套原理图、PCB、固件与桌面客户端在 [GitHub](https://github.com/makoshan/OpenEMG){.link-live-not}[^1] 开源 | 16 通道日常整天佩戴仍偏重；干电极在刚佩戴与出汗阶段接触阻抗会漂移，需贴肤接触监测与离线滤波保护 |
| **算法与排名** | 大规模预训练配合端侧蒸馏，首次参加 Codabench 全球肌电大赛在 164 支有效队伍（743 名注册者）中排第 7 名（`makoshan`，MAE `13.78°`，距榜首 `0.30°`） | 跨日重戴与跨被试零样本仍有掉分（机理参见 [周刊 #003](/weekly/issue-003/)）；全天候空闲防误触仍依赖两段式离合 |
| **交互原型** | 悬空不碰键鼠完成道教结印手势实时控游戏；现场 16 路原生客户端直连蓝牙并唤醒本地 OpenClaw 与双足机器人 Microduck | 当前空气架子鼓等交互演示尚未全部迁移到自研量产版腕带；后续以 8 通道做薄为主线 |
| **多模态扩展** | 下一代规划纵向做薄 8 通道日常版，横向在智能眼镜上自研眼电（EOG）与脑电（EEG），实现「看一眼锁定，轻捏拍板」 | 眼镜端斜置眼电导联与前额脑电串扰边界参见 [周刊 #004](/weekly/issue-004/)，目前处于工程样机阶段 |

![图 1　OpenClaw Shenzhen Meetup 主舞台现场：介绍前臂先于指尖 30–100 ms 放电、16 颗贴肤干电极与百 KB 端侧小模型。](/press/openemg-shenzhen-meetup-fig01-stage.jpg)

# 二、从悬空结印、空气乐器到 OpenClaw Shenzhen Meetup {#meetup}

做 OpenEMG 最初的动机很简单：想让双手悬在半空、完全不碰键盘和触控板，只靠指尖轻轻一捏，就能用道教结印手势隔空玩游戏，或者直接唤醒家里 24 小时常驻的 OpenClaw 助手。

在安静工位和地铁里，语音口令并不总是方便开口；纯视觉手势追踪在手垂在身侧或揣进口袋时又会被遮挡。把传感器退回到手腕上，像戴一块表一样常驻采集，就能在几乎零身体幅度下完成输入。为了把延迟与防误触逼到最苛刻的边界，我们还在原生桌面端做了「空气乐器 · Air Drums」合奏舞台：食指轻捏敲军鼓、中指轻捏踩底鼓、左右挥腕撒花助兴，桌上的实体 Microduck 则用纯鸭叫移频成 12 平均律唱主旋律（零人声 TTS），同时支持 OpenClaw 现场生成鼓谱伴奏。

![图 2　原生桌面端「空气乐器 · Air Drums」Livehouse 舞台（左）与桌面实体 Microduck 联调实拍（右）。](/press/openemg-shenzhen-meetup-fig06-air-drums.jpg)

这次带着 16 路无线肌电手环与 Microduck，一起来到 OpenClaw Shenzhen Meetup 做了现场演示。

![图 3　OpenClaw Shenzhen Meetup 现场，手捧 Microduck 与「MADE IN SHENZHEN」大龙虾装置合影。](/press/openemg-shenzhen-meetup-fig02-openclaw.jpg)

# 三、为什么是手腕肌电：AI 时代的带宽鸿沟与七条神经原理 {#principles}

在 AI 时代，人机交互面临一个极度不对称的瓶颈。正如 [CTRL-labs](https://en.wikipedia.org/wiki/CTRL-labs){.link-live-not} 创始人、Meta Reality Labs 神经运动接口负责人 Thomas Reardon 在 [GV Theory and Practice S4E3](https://podcast.gv.com/reardon/){.link-live-not}[^2] 中拆解的那样，AI 正以极高带宽向人类持续输出信息，但人类靠敲键盘、动嘴说话把意图传回给机器，有效带宽慢了大约一百万倍。

把神经接口放在手腕而不是颅内，背后有几条直接的电生理依据[^3]：

1. **双手是人体最高带宽的输出口**：大脑运动皮层与外周运动神经元分配给双手的神经资源，大约是发声与说话的两倍，手指精细控制天生适合做高频人机输入。
2. **前臂肌肉是天然的生物信号放大器**：大脑皮层的原始电信号隔着颅骨极其微弱，而指令沿脊髓传到前臂肌纤维后，经由神经肌肉接头触发[运动单位动作电位（MUAP）](/weekly/deluca-1997/)[^4]，被肌纤维自然放大到十至数百微伏，在皮肤表面就能无创读取。
3. **意图先于物理动作约 100 毫秒**：拉动五指弯曲的浅层屈肌束位于前臂而非手掌，指尖真正移动哪怕一毫米之前，前臂肌电脉冲已经提前 30–100 ms 到达，这段机电延迟恰好抵消无线传输与端侧推理耗时。
4. **大脑共同适应与全新控制维度**：在持续反馈下，大脑只需几分钟共同适应（co-adaptation）就能将发力幅度收敛到几乎看不见的微弱搏动，甚至无需真正弯曲手指，就能多出独立于传统手势之外的新神经控制维度，微微一搏即可唤醒 OpenClaw。

# 四、规模定律与端侧蒸馏：Codabench 全球第 7 名 {#benchmark}

非侵入式表面肌电过去长期卡在「换一个人戴就失效」的泛化难题上。Meta 在 [*Nature*（2025）](https://doi.org/10.1038/s41586-025-09255-w){.link-live-not .extract-not}[^5] 中验证了表面肌电同样服从跨人幂律缩放：随着训练被试规模扩大，通用解码精度可预测地持续提升。

顺着这条路线，我们将大规模跨人预训练与端侧模型蒸馏结合起来，把推理压进轻量端侧网络，首次参加 Codabench 全球肌电手部姿态解码大赛，在 164 支有效排名队伍（743 名注册参赛者）中拿到第 7 名（`makoshan`，平均关节角度误差 `13.78°`，距第一名仅 `0.30°`）。

![图 4　Codabench 全球肌电大赛实时榜单截图：164 支排名队伍中位列第 7（makoshan，MAE 13.78°）。](/press/openemg-shenzhen-meetup-fig03-rank7.png)

# 五、全栈开源硬件与下一步多模态路线 {#hardware}

决定全栈自研硬件的原因很直接：市面上买不到既适合日常佩戴、又完全开放原始多通道肌电信号的腕带。OpenEMG 现行 16 通道版本把机身厚度压到 9.7 mm，环绕手腕排布 34 颗镀金干电极，遵循 [SENIAM 2000](/weekly/seniam-2000/)[^6] 双极间距与前端共模抑制边界，并将原理图、PCB、固件、原生桌面客户端和模型代码全部开源。

![图 5　OpenEMG 16 路无线肌电手环整机渲染（左）与双板叠层爆炸结构（右）。](/press/openemg-shenzhen-meetup-fig04-hardware.jpg)

实测中也暴露出清晰的取舍：16 通道适合研究和全手势解码，但面向全天无感佩戴仍然偏重。因此下一阶段分两条线并行推进：

- **纵向做薄**：推出 8 通道日常轻量版腕带，把佩戴负担降到接近普通手表表带。
- **横向扩展**：在日常眼镜形态里自研眼电（EOG）与脑电（EEG）采集，将眼动指向与手腕肌电确认耦合起来——看一眼锁定目标，指尖轻捏一下拍板。

![图 6　OpenClaw Shenzhen Meetup 社区大合照。全部开源资料见 openemg.org 与 github.com/makoshan/OpenEMG。](/press/openemg-shenzhen-meetup-fig05-community.jpg)

# 参考文献与一手资料 {#references}

[^1]: OpenEMG 开源项目主页与完整硬件/固件/代码仓库：[openemg.org](https://openemg.org){.link-live-not .extract-not} 与 [github.com/makoshan/OpenEMG](https://github.com/makoshan/OpenEMG){.link-live-not .extract-not}。
[^2]: Dr. Thomas Reardon 访谈：*Communicating Between Brain and Machine*, GV Theory and Practice S4E3，[podcast.gv.com/reardon](https://podcast.gv.com/reardon/){.link-live-not .extract-not}。
[^3]: 经典神经解剖学参考：Eric R. Kandel 等，《神经科学原理》第 6 版（*Principles of Neural Science*, 6th ed.）Penfield 运动皮层图谱（Fig. 4–8B）与神经肌肉接头（Fig. 12–1）；19 世纪前臂与手部神经彩色石版画取自 Wellcome Collection（Plate 18, CC0）。
[^4]: Carlo J. De Luca (1997), *The Use of Surface Electromyography in Biomechanics*, Journal of Applied Biomechanics，本站完整中文精译见 [周刊 #000](/weekly/deluca-1997/)。
[^5]: Kaifosh, Reardon et al. (2025), *A generic non-invasive neuromotor interface for human-computer interaction*, *Nature*，[doi:10.1038/s41586-025-09255-w](https://doi.org/10.1038/s41586-025-09255-w){.link-live-not .extract-not}，科学家中文访谈精译见 [播客精译 008](/weekly/meta-neuromotor-podcast-77/)。
[^6]: Hermens et al. (2000), *Development of recommendations for SEMG sensors and sensor placement procedures* (SENIAM)，本站精注中译见 [经典 002](/weekly/seniam-2000/)。
