# 馬可福音：風和海也聽從他

走進馬可福音的像素體驗遊戲（HD-2D 風格）。化身旅人，跟著耶穌走得很快的腳步：四個朋友拆開房頂把癱子縋下來，大風浪裡的船忽然平靜，睚魯的女兒站起來，瞎子先看見會走的樹，窮寡婦投下兩個小錢，一路走到各各他，再走到石頭已經滾開的墳墓。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/mark/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)、[歷代志上](https://goodlife-techmj.github.io/1-chronicles/)、[歷代志下](https://goodlife-techmj.github.io/2-chronicles/)、[以斯拉記](https://goodlife-techmj.github.io/ezra/)、[尼希米記](https://goodlife-techmj.github.io/nehemiah/)、[以斯帖記](https://goodlife-techmj.github.io/esther/)、[約伯記](https://goodlife-techmj.github.io/job/)、[詩篇](https://goodlife-techmj.github.io/psalms/)、[箴言](https://goodlife-techmj.github.io/proverbs/)、[馬太福音](https://goodlife-techmj.github.io/matthew/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

全卷 16 章、678 節都走得到。

- 第一章「福音的起頭」
- 第二章「拆開的房頂」
- 第三章「常和他同在」
- 第四章「住了吧，靜了吧」
- 第五章「不要怕，只要信」
- 第六章「五個餅、兩條魚」
- 第七章「開了吧」
- 第八章「你們說我是誰」
- 第九章「山上和山下」
- 第十章「往耶路撒冷去」
- 第十一章「和散那」
- 第十二章「兩個小錢」
- 第十三章「要警醒」
- 第十四章「阿爸，父啊」
- 第十五章「各各他」
- 第十六章「他已經復活了」

## 帶學生讀之前

第五章記載被鬼附的人，第六章記載施洗約翰被殺，第十四、十五章記載耶穌被捉拿、被打、被釘十字架，內容比較沉重。經文照原樣呈現，畫面只畫熄掉的燈、黑了的天和遠遠的山，第六、十四、十五章開始前也會先提醒。第十章談到離婚，請老師先看過，再決定怎麼帶。有同學說到自己也有難過的心情，請陪他去找輔導老師。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`narrate.js`、`deeds.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/gospel.js`：每一章的劇本都從這裡拿零件
- `js/miracles.js`：耶穌和門徒、醫治、天使
- `js/galilee.js`：湖、漁船、會堂、山坡
- `js/jerusalem.js`：聖殿、樓上的房間、客西馬尼、各各他、園子裡的墳墓
- `js/playbook.js`、`stages.js`：一幕的寫法和常用的場景
- `js/houses.js`、`treasury.js`、`parade.js`：拆開房頂的家、殿裡的銀庫、進耶路撒冷
- `js/passion.js`：晚餐、客西馬尼、各各他和墳墓的場景
- `js/parables.js`：比喻裡的東西
- `js/opening.js`、`curtain.js`：開場畫面
- `js/cast.js`、`actors.js`：人物的樣子和名字
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`places.js`：像素圖、器物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
