# 小焕的创意游乐场

把一点好奇，玩成一点惊喜。一个关于光、汉字与小物件的创意展厅。

在线入口：https://ivan666jjj.github.io/xiaohuan-playground/

## 十件小作品

| 作品 | 在线游玩 | 完整离线包 |
|---|---|---|
| 梦幻粒子圣诞树 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=christmas) | [ZIP](downloads/christmas.zip) |
| 粒子玫瑰花束 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=rose) | [ZIP](downloads/rose.zip) |
| 烟花花园 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=fireworks) | [ZIP](downloads/fireworks.zip) |
| 星光涂鸦 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=stardraw) | [ZIP](downloads/stardraw.zip) |
| 萤火花园 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=firefly) | [ZIP](downloads/firefly.zip) |
| 字的表情 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=emojis) | [ZIP](downloads/emojis.zip) |
| 墨象 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=ink) | [ZIP](downloads/ink.zip) |
| 篆书卡片 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=seal-card) | [ZIP](downloads/seal-card.zip) |
| 一个字的一生 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=character-life) | [ZIP](downloads/character-life.zip) |
| 一枚枫叶发夹 | [打开](https://ivan666jjj.github.io/xiaohuan-playground/play.html?id=maple) | [ZIP](downloads/maple.zip) |

下载后请解压整个文件夹，再双击其中的 `index.html`。文字生成工具要保留同目录的字体，不要只取出 HTML。圣诞树基础动画可离线使用，可选摄像头手势模型需要联网。

## 本地预览

无需 npm、构建工具或账号。

```sh
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080/`。首页使用 ES modules，请通过本地服务器预览；作品下载包则可直接用本地 HTML 打开。

## 维护

- `catalog.mjs`：作品说明、分类、版本和下载入口。
- `index.html`、`style.css`、`app.mjs`、`art.mjs`：夜色展厅首页及生成式封面。
- `play.html`、`player.mjs`：独立游玩页，一次只加载一件作品。
- `assets/toys.js`：三件自制粒子小游戏的 Canvas 绘制与触屏交互。
- `works/`：经筛选的公开作品及必要资源。
- `downloads/`：独立离线 ZIP 包。
- `NOTICES.md`、`licenses/`：第三方来源和授权。
- GitHub Pages 从 `main` 分支根目录部署，所有站内路径均为相对路径。

本站没有流量统计、访客账号或上传后端。作品不包含私人祝福；必要的作者署名与授权说明保留。封面为生成式视觉示意，点击后打开真实作品。

## 许可

新首页与自制代码以 [MIT](LICENSE) 发布。字体、数据及第三方组件另有各自许可，详见 [来源与许可](NOTICES.md)。欢迎学习与继续创作，请保留相关版权声明。
