# 来源与许可

“小焕的创意游乐场”是严毓焕（Yan Yuhuan）的小型创意作品集。新的首页、清单、游玩容器与生成式封面采用 MIT 许可；每件作品使用的第三方代码、字体和数据保留其原有许可，不能用首页的 MIT 许可替代。

## 作品与来源

| 作品 | 来源与说明 |
|---|---|
| 梦幻粒子圣诞树 | 自制交互及增强；内嵌 Three.js、UnrealBloomPass，遵循 Three.js MIT 许可。可选手势使用 Google MediaPipe，遵循 Apache-2.0；模型在用户主动开启摄像头后联网加载。原作中的第三方实现参考链接保留。 |
| 粒子玫瑰花束 | 自制 Canvas/WebGL 粒子与花束几何；此次公开副本移除了私人文字粒子及其未使用字体，不包含私人祝福。 |
| 烟花花园、星光涂鸦、萤火花园 | 自制 Canvas 互动小游戏、粒子几何与绘制代码，采用本仓库 MIT 许可；不使用外部图像、账号、网络模型或统计服务。 |
| 字的表情、墨象、篆书卡片 | 来自 [zhuanshu-tools](https://github.com/Ivan666jjj/zhuanshu-tools)，页面代码 MIT，所用字体许可见下文及作品原有声明。 |
| 一个字的一生 | 来自 [yigezi](https://github.com/Ivan666jjj/yigezi)，详细的数据、字体来源与许可见 [THIRD_PARTY_NOTICES](works/character-life/THIRD_PARTY_NOTICES.md)。上古音等内容属于学术构拟。 |
| 一枚枫叶发夹 | 自制枫叶发夹三维设计的无刻字版本；预览使用 Three.js。STL/DXF 是设计参考文件，不提供制造安全保证。 |

## 字体

- 开元小篆：SIL Open Font License 1.1。来源：https://github.com/frankslin/kaiyuan-small-seal-font 。全文：[KaiyuanSeal-OFL](licenses/KaiyuanSeal-OFL.txt)。
- 全字库说文解字补充字形：政府资料开放授权条款第 1 版（OGDL-Taiwan-1.0）。显名声明：**數位發展部，CNS11643中文標準交換碼全字庫網站，https://www.cns11643.gov.tw**。详见 [字形来源与授权](licenses/字形来源与授权.md)。
- 鏡原甲骨文字库 Oracular，Peichao Qin：SIL OFL 1.1。来源：https://oracular.azurewebsites.net/ 。全文：[Oracular-OFL](licenses/Oracular-OFL.txt)。
- 字体在线副本按内容去重，名称和内嵌版权信息没有修改；每个离线包都附带其必要字库和声明。

## 第三方组件

- [Three.js MIT 许可](licenses/Threejs-MIT.txt)。
- [MediaPipe Apache-2.0 许可](licenses/MediaPipe-Apache-2.0.txt)。
- 作品的署名、版权或来源说明应在再分发时保留。首页封面是自制生成式视觉示意，不是作品运行截图，也未使用外部参考图片。

## 本地数据与隐私

本作品集不设置账号，不安装流量统计，不在仓库保存访客上传的内容。输入文字、生成图片和上传照片由浏览器本地处理。摄像头仅在圣诞树作品中由用户主动开启；可选模型下载需要联网。GitHub 托管服务有其自身的网络日志和隐私政策，不属于作品集应用的数据收集。
