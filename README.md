#  湖口鄉立圖書館－學生志工服務預約系統

##  DEMO網址 https://hklib-2c8ac.web.app/booking.html

##  專案介紹

本專案為湖口鄉立圖書館學生志工服務預約系統，主要提供學生線上預約志工服務時段，並協助圖書館管理預約資料及服務名額。

透過網頁介面，學生可以查詢可預約日期、選擇服務時段、填寫個人資料及取消預約，減少人工登記與電話聯繫的作業時間。

##  開發目的

- 提供學生方便的線上預約管道。
- 降低圖書館人工處理預約資料的負擔。
- 即時管理各日期及時段的服務名額。
- 避免超額預約及重複使用名額。
- 提供預約成功及取消預約的通知功能。

##  使用技術

| 技術 | 用途 |
|---|---|
| HTML5 | 建立網頁結構 |
| CSS3 | 網頁版面設計及 RWD 響應式排版 |
| JavaScript ES6+ | 前端互動、表單驗證及預約流程 |
| Firebase | 雲端服務平台 |
| Cloud Firestore | 儲存及管理預約資料 |
| Google Apps Script | 處理電子郵件通知 |
| Fetch API | 前端呼叫電子郵件通知服務 |

##  系統功能

### 學生端

- 查詢可預約日期。
- 選擇上午或下午服務時段。
- 顯示各時段剩餘名額。
- 填寫姓名、聯絡電話及電子郵件。
- 送出預約並取得預約編號。
- 使用預約編號及電話查詢取消預約。
- 預約成功及取消預約時發送電子郵件通知。
- 避開已設定的休館日期。

### 名額管理

- 依日期及時段管理預約名額。
- 額滿時自動停止該時段的預約。
- 使用 Firestore Transaction 處理預約資料及名額更新，降低多人同時預約造成超額的風險。

##  資料庫設計

本系統使用 Firebase Cloud Firestore 作為雲端資料庫。

主要資料集合：

### 1. reservations

儲存學生預約資料，例如：

- 預約編號
- 預約日期
- 預約時段
- 學生姓名
- 聯絡電話
- 電子郵件
- 預約狀態
- 建立時間

### 2. capacities

儲存各日期及時段的名額使用狀況，例如：

- 日期及時段識別
- 已預約人數
- 最後更新時間

### 3. closed_dates

儲存圖書館休館日期，用於判斷學生是否能選擇該日期進行預約。

##  系統架構

本系統採用雲端服務架構：

1. **前端網頁：** 使用 HTML、CSS、JavaScript 建立學生預約介面。
2. **資料庫服務：** 透過 Firebase SDK 連接 Cloud Firestore，讀取及寫入預約資料。
3. **預約處理：** 使用 Firestore Transaction，同步處理預約紀錄與名額數量。
4. **通知服務：** 透過 Fetch API 呼叫 Google Apps Script，執行電子郵件通知。

##  專案檔案

```text
專案資料夾/
├── booking.html
├── index.html
├── firebase.json
├── google-apps-script/
│   └── Code.gs
└── EMAIL_GAS_SETUP.txt
```

實際檔案名稱及目錄請依專案目前的資料夾內容調整。

##  環境設定

### Firebase 設定

1. 建立 Firebase 專案。
2. 啟用 Cloud Firestore。
3. 建立所需的資料集合。
4. 將 Firebase 專案設定填入前端 JavaScript。
5. 設定適當的 Firestore Security Rules。

### Google Apps Script 設定

1. 建立 Google Apps Script 專案。
2. 設定電子郵件通知程式。
3. 部署為網頁應用程式。
4. 將部署網址設定至前端的電子郵件通知端點。

##  執行方式

1. 下載或複製本專案。
2. 完成 Firebase 專案設定。
3. 完成 Google Apps Script 部署及網址設定。
4. 使用瀏覽器開啟預約網頁，或依 Firebase Hosting 設定部署網站。

##  注意事項

- Firebase 設定及資料庫存取權限應妥善管理。
- Firestore 必須設定適當的安全規則，避免未授權存取。
- Google Apps Script 部署網址及相關設定應依實際環境配置。
- 不應將管理者密碼、私密金鑰或其他敏感資訊提交至公開版本控制平台。

##  開發說明

本專案以實際圖書館學生志工預約需求為出發點，整合前端網頁、雲端資料庫及電子郵件通知服務，實作線上預約、名額控管及取消預約等功能。

透過本專案累積 HTML、CSS、JavaScript、Firebase Firestore 與 Google Apps Script 的整合開發經驗。
