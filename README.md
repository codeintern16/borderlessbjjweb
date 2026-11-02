# Borderless BJJ Official Website

> A lightweight, zero-dependency commercial static website engineered for high performance, accessibility, and strict front-end security standards.

---
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
## 🥋 Project Overview

**Borderless BJJ (無界柔術)**網站

* **Live Demo**: [https://codeintern16.github.io/borderlessbjjweb/](https://codeintern16.github.io/borderlessbjjweb/)
* **Architecture**: Pure Static SPA/MPA Architecture

---
```text
borderlessbjjweb/
├── css/                  # 獨立樣式表（版面佈局、主題變數、微動畫）
│   └── index.css
├── html/                 # 子頁面模組（課程、師資、場館、交通指引）
├── image/                # 最佳化影像資源與社群向量 Icon
│   ├── mediaicon/
│   ├── slidewin/
│   └── logo1.png
├── javascript/           # 零相依獨立原生腳本
│   ├── hamburger.js      # 抽屜選單狀態機與觸控行為控制
│   └── rolltop.js        # 平滑捲動與視窗偵聽
├── index.html            # 形象入口首頁（包含 CSP 安全標頭宣告）
└── README.md
