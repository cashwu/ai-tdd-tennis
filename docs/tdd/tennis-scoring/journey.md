# Tennis Scoring TDD Journey

## 開始想法

實作網球計分系統。網球計分很特別：0, 15, 30, 40, Deuce, Advantage, Win。

**Kent Beck 提醒：不要想太多！從最簡單的開始。**

## 🤔 第一個測試該寫什麼？

讓我們從最簡單的情境開始思考：

### 想法 1：比賽開始時
**情境**：新的比賽剛開始，兩個球員都還沒得分。
**問題**：比分應該是什麼？

✅ 這很簡單！比賽開始時應該是「0-0」或「Love-All」

### 想法 2：只有一個球員得分
**情境**：球員 1 贏得第一分。
**問題**：比分應該是什麼？

✅ 這也很直接！應該是「15-0」

### 想法 3：複雜的 Deuce 狀況
**情境**：兩個球員都得 40 分時...
**問題**：這涉及 Deuce, Advantage...

❌ 太複雜了！留到後面再說。

## 💡 決定：從最簡單的開始

**第一個測試**：比賽開始時的分數

為什麼選這個？
- 最簡單
- 不需要複雜邏輯
- 每個網球比賽都從這裡開始
- 容易驗證

## TDD 循環記錄

### 第 1 輪 - 2025-10-15 22:00

#### 🤔 想法

比賽剛開始時，兩個球員都還沒得分，比分應該是 "Love-All" 或 "0-0"。

**為什麼這是好的第一個測試？**
- 最基本的情境
- 不需要任何計分邏輯
- 建立基本結構（TennisGame 類別、getScore 方法）
- 可以用 Fake It 快速通過

#### 🔴 Red - 寫測試

**測試名稱**：比賽開始時的分數應該是 Love-All

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('比賽開始時的分數應該是 Love-All', () => {
  const game = new TennisGame('player1', 'player2');
  const score = game.getScore();
  expect(score).toBe('Love-All');
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
ReferenceError: TennisGame is not defined

  > 11 |     const game = new TennisGame('player1', 'player2');
         |                  ^
```

**失敗原因**：TennisGame 類別還不存在（這是預期的！）

#### 🟢 Green - 讓測試通過

**策略**：Fake It（假實作）

**實作說明**：
建立了最簡單的 TennisGame 類別：
- constructor 接受兩個球員名字
- getScore() 直接回傳 "Love-All"（硬編碼！）
- 完全沒有任何計分邏輯

**程式碼位置**：`src/TennisGame.js`

**實作程式碼**：
```javascript
class TennisGame {
  constructor(player1Name, player2Name) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
  }

  getScore() {
    return 'Love-All'; // 假實作！
  }
}
```

**測試結果**：✅ 通過！

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
```

#### 🤔 反思

**這個實作明顯是假的嗎？**
- 是的！getScore() 只會回傳 "Love-All"
- 完全沒有計分邏輯
- 這正是 Fake It 的精髓

**需要下一個測試嗎？**
- 是的！需要一個球員得分的測試
- 這會逼出真正的計分邏輯

**有重複嗎？**
- 目前沒有明顯的重複
- 程式碼很簡單

**感覺如何？**
- 很順利！快速得到綠燈
- Kent Beck 的 Fake It 真的有效
- 保持小步前進的節奏

#### 🔵 Refactor - 重構檢查

**檢查清單**：

✅ **有重複的程式碼嗎？**
- 沒有。只有一個類別，一個方法。

✅ **有硬編碼的值嗎？**
- 有！`return 'Love-All'` 是硬編碼。
- **但是**：這是 Fake It 策略的一部分
- 下一個測試會逼出真正的實作
- 目前保持原樣

✅ **命名清楚嗎？**
- `TennisGame` ✓ 清楚
- `getScore()` ✓ 清楚
- `player1Name`, `player2Name` ✓ 清楚

✅ **函式太長嗎？**
- 沒有。getScore() 只有一行。

✅ **有不必要的複雜度嗎？**
- 沒有。程式碼已經很簡單了。

**重構決定**：
- **不需要重構**
- 程式碼已經很簡單、清楚
- 硬編碼是刻意的（Fake It 策略）
- 下一個測試會推動設計演進

**測試狀態**：✅ 持續通過

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
```

### 第 1 輪完成 - 2025-10-15 22:50

#### 💭 回顧與學習

**這一輪做了什麼**
- 寫了第一個測試：比賽開始時的分數應該是 Love-All
- 用 Fake It 策略：直接回傳 "Love-All"（硬編碼）
- 快速得到第一個綠燈 🟢
- 檢查重構：沒有需要改善的地方

**學到了什麼**
- ✅ Kent Beck 的 Fake It 策略真的有效！
- ✅ 硬編碼不是壞事，是快速前進的方式
- ✅ 保持小步前進很舒服
- ✅ 測試驅動設計的感覺：從測試開始，讓設計浮現

**設計如何演進**
- 建立了基本結構：TennisGame 類別
- 有了 getScore() 方法
- 目前只有最簡單的實作（硬編碼）
- 下一個測試會推動設計演進

**目前的進度感覺**
- 😊 很順利！
- 節奏很好（幾分鐘完成一輪）
- 信心滿滿，準備下一步

#### 🎯 下一個測試的思考

**現在該測試什麼？**

讓我想幾個選項：

##### 選項 1：球員 1 得一分 → "Fifteen-Love"
```javascript
test('球員 1 得一分', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Fifteen-Love');
});
```
**分析**：
- ✅ 很自然的下一步
- ✅ 會逼出計分邏輯
- ✅ 需要 wonPoint() 方法
- ✅ 需要追蹤分數

##### 選項 2：球員 2 得一分 → "Love-Fifteen"
```javascript
test('球員 2 得一分', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Love-Fifteen');
});
```
**分析**：
- ✅ 也是自然的下一步
- ⚠️ 和選項 1 很類似
- 🤔 可能可以用三角測量

##### 選項 3：雙方各得一分 → "Fifteen-All"
```javascript
test('雙方各得一分', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Fifteen-All');
});
```
**分析**：
- ⚠️ 步伐較大
- 需要處理兩個球員的分數
- 可能會讓實作變複雜

#### 💡 決定：選項 1 - 球員 1 得一分

**為什麼選這個？**
- 最簡單、最自然的下一步
- 從 Love-All 到有人得分
- 會建立計分的基本結構
- 保持小步前進

**預期會發生什麼**
1. 需要 wonPoint(playerName) 方法
2. 需要追蹤每個球員的分數（可能用變數）
3. getScore() 需要根據分數回傳不同字串
4. 可能先用 if/else 和硬編碼（繼續 Fake It）

**下一輪的策略**
- 可以繼續用 Fake It
- 或者如果實作很明顯，用 Obvious Implementation
- 保持簡單

#### 📝 下一步

執行 `/tdd-next-test` 寫第二個測試

---

### 第 2 輪 - 2025-10-15 23:00

#### 🔴 Red - 寫測試

**測試名稱**：球員 1 得一分後，分數應該是 Fifteen-Love

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('球員 1 得一分後，分數應該是 Fifteen-Love', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');  // 球員 1 得一分
  const score = game.getScore();
  expect(score).toBe('Fifteen-Love');
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
TypeError: game.wonPoint is not a function

  > 35 |     game.wonPoint('player1');
       |          ^
```

**失敗原因**：TennisGame 類別還沒有 `wonPoint()` 方法

**分析**：
- 這是預期的失敗！
- 測試告訴我們需要實作 `wonPoint()` 方法
- 還需要追蹤每個球員的分數
- getScore() 需要能回傳不同的分數

**下一步**：執行 `/tdd-pass` 讓測試通過

#### 🟢 Green - 讓測試通過

**策略**：Fake It + 簡單實作

**實作說明**：
1. 加入 `player1Score` 和 `player2Score` 變數追蹤得分次數
2. 實作 `wonPoint(playerName)` 方法：判斷球員並增加對應分數
3. 修改 `getScore()` 用兩個簡單的 if 判斷：
   - `0-0` → "Love-All"
   - `1-0` → "Fifteen-Love"
4. 其他情況還沒處理（等下一個測試）

**程式碼位置**：`src/TennisGame.js`

**關鍵程式碼**：
```javascript
constructor(player1Name, player2Name) {
  this.player1Name = player1Name;
  this.player2Name = player2Name;
  this.player1Score = 0;  // 追蹤分數
  this.player2Score = 0;
}

wonPoint(playerName) {
  if (playerName === this.player1Name) {
    this.player1Score++;
  } else {
    this.player2Score++;
  }
}

getScore() {
  if (this.player1Score === 0 && this.player2Score === 0) {
    return 'Love-All';
  }
  if (this.player1Score === 1 && this.player2Score === 0) {
    return 'Fifteen-Love';  // 假實作！
  }
  // 其他情況還沒處理
}
```

**測試結果**：✅ 通過！

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
```

#### 🤔 反思

**這個實作明顯是假的嗎？**
- 是的！`getScore()` 只處理兩種特定情況
- 完全沒有通用的分數轉換邏輯
- 但這正是 Fake It 的精髓

**有沒有重複的程式碼？**
- `if` 判斷中的 `this.player1Score` 和 `this.player2Score` 重複出現
- 但目前還不明顯，等更多測試再說

**需要下一個測試嗎？**
- 是的！需要測試其他分數組合
- 例如：球員 2 得一分 → "Love-Fifteen"
- 或者：球員 1 得兩分 → "Thirty-Love"

**感覺如何？**
- 很好！快速得到綠燈
- 實作很簡單，但足以通過測試
- 保持小步前進的節奏

**下一步**：執行 `/tdd-clean` 檢查是否需要重構

#### 🔵 Refactor - 重構檢查

**檢查清單**：

✅ **有重複的程式碼嗎？**
- `player1Score` 和 `player2Score` 重複出現
- 但這是追蹤兩個不同球員的必要設計
- 目前沒有明顯的提取機會

✅ **有硬編碼的值嗎？**
- 有！`"Love-All"` 和 `"Fifteen-Love"` 是硬編碼
- **但是**：這是 Fake It 策略的一部分
- 需要更多測試才能看出通用模式
- Kent Beck：等到有三個類似案例（Rule of Three）

✅ **命名清楚嗎？**
- `player1Name`, `player2Name` ✓
- `player1Score`, `player2Score` ✓
- `wonPoint()` ✓
- `getScore()` ✓

✅ **函式太長嗎？**
- `constructor`: 4 行 ✓
- `wonPoint()`: 5 行 ✓
- `getScore()`: 7 行 ✓

✅ **有不必要的複雜度嗎？**
- 沒有。實作已經很簡單了。

✅ **測試和實作之間的重複？**
- 測試期待 `"Fifteen-Love"`，實作也回傳 `"Fifteen-Love"`
- 這是明顯的重複（硬編碼）
- **但是**：這是正常的，下一個測試會逼出真實作

**重構決定**：
- **不需要重構**
- 程式碼已經很簡單、清楚
- 硬編碼是刻意的（Fake It 策略）
- 還沒有明顯的重複模式需要抽取
- 過早抽象會導致錯誤的設計
- 需要更多測試來揭示真正的模式

**Kent Beck 的智慧**：
> "等到有三個類似的案例時，才進行抽象。" (Rule of Three)

目前只有兩個測試案例，還不夠。

**測試狀態**：✅ 持續通過

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
```

**下一步**：執行 `/tdd-reflect` 反思這一輪，決定下一個測試

### 第 2 輪完成 - 2025-10-15 23:15

#### 💭 回顧與學習

**這一輪做了什麼**
- 🔴 Red：寫了第二個測試「球員 1 得一分 → Fifteen-Love」
- 🟢 Green：實作 `wonPoint()` 方法和追蹤分數的機制
- 🔵 Refactor：檢查後決定不重構（Rule of Three）

**學到了什麼**
- ✅ Fake It 策略持續有效！`getScore()` 只用簡單的 if 就通過了
- ✅ 用 `player1Score` 和 `player2Score` 追蹤分數很直觀
- ✅ Kent Beck 的 **Rule of Three**：等到有三個類似案例才抽象
- ✅ 硬編碼不是壞事，是通往好設計的墊腳石
- ✅ 不要過早抽象 - 目前只有 2 個案例，還不是抽象的時機

**設計如何演進**
- 建立了計分追蹤機制（`player1Score`, `player2Score`）
- 加入了 `wonPoint()` 方法來記錄得分
- `getScore()` 目前用硬編碼處理兩種情況：
  - `0-0` → "Love-All"
  - `1-0` → "Fifteen-Love"
- 其他情況還未處理（刻意的！）

**目前的進度感覺**
- 😊 非常順利！
- 節奏很好（Red-Green-Refactor-Reflect 大約 15 分鐘）
- 實作很簡單，沒有過度設計
- 信心持續增加

#### 🎯 下一個測試的思考

**現在該測試什麼？**

讓我想幾個選項：

##### 選項 1：球員 1 得兩分 → "Thirty-Love"
```javascript
test('球員 1 得兩分後，分數應該是 Thirty-Love', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Thirty-Love');
});
```
**分析**：
- ✅ 自然的延續（1分 → 2分）
- ✅ 會繼續逼出更多 if 判斷
- ✅ 保持小步前進

##### 選項 2：球員 2 得一分 → "Love-Fifteen"
```javascript
test('球員 2 得一分後，分數應該是 Love-Fifteen', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Love-Fifteen');
});
```
**分析**：
- ✅ 測試另一個球員
- ✅ 驗證 `wonPoint()` 對兩個球員都有效
- ✅ 可能會用三角測量

##### 選項 3：雙方各得一分 → "Fifteen-All"
```javascript
test('雙方各得一分後，分數應該是 Fifteen-All', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Fifteen-All');
});
```
**分析**：
- ✅ 測試平手的情況
- ✅ 引入 "All" 的概念
- ⚠️ 步伐稍大（兩個球員都得分）

#### 💡 決定：選項 2 - 球員 2 得一分

**為什麼選這個？**
- **三角測量**：目前只測試了球員 1 得分
- **驗證對稱性**：確認 `wonPoint()` 對兩個球員都正確
- **準備抽象**：有了球員 1 和球員 2 的案例，接近 Rule of Three
- **步伐合適**：不會太大，保持簡單

**預期會發生什麼**
1. `wonPoint('player2')` 應該增加 `player2Score`
2. `getScore()` 需要新的 if 判斷：`0-1` → "Love-Fifteen"
3. 可能會開始看出模式（但還不會抽象）
4. 繼續用 Fake It 策略

**達成 Rule of Three 的進度**
```
✅ 案例 1: 0-0 → Love-All
✅ 案例 2: 1-0 → Fifteen-Love
🎯 案例 3: 0-1 → Love-Fifteen  ← 下一個
   案例 4: 2-0 → Thirty-Love   ← 之後
   ...
```

三個案例之後，可能就能看出抽象的模式了！

#### 📝 下一步

執行 `/tdd-next-test` 寫第三個測試（球員 2 得一分）

---

### 第 3 輪 - 2025-10-15 23:20

#### 🤔 想法

使用**三角測量**策略來驗證 `wonPoint()` 方法的對稱性。

**為什麼要寫這個測試？**
- 目前只測試了球員 1 得分（`1-0`）
- 需要測試球員 2 得分（`0-1`）來驗證對稱性
- 確保 `wonPoint('player2')` 也正確工作
- 這是第三個案例，接近 Kent Beck 的 Rule of Three

**從上一輪學到什麼？**
- Fake It 策略很有效
- 硬編碼是正常的，不要急著抽象
- 需要更多案例才能看出模式

#### 🔴 Red - 寫測試

**測試名稱**：球員 2 得一分後，分數應該是 Love-Fifteen

**策略**：三角測量（Triangulation）

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('球員 2 得一分後，分數應該是 Love-Fifteen', () => {
  // 【測試目的】：三角測量 - 驗證 wonPoint() 對球員 2 也正確工作

  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player2');  // 球員 2 得一分
  const score = game.getScore();
  expect(score).toBe('Love-Fifteen');  // 0-15
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
expect(received).toBe(expected)

Expected: "Love-Fifteen"
Received: undefined

  > 62 |     expect(score).toBe('Love-Fifteen');
       |                   ^
```

**失敗原因**：
- `getScore()` 沒有處理 `player2Score === 1 && player1Score === 0` 的情況
- 因為沒有對應的 if 判斷，所以回傳 `undefined`
- 這是預期的失敗！

**分析**：
- `wonPoint('player2')` 應該有正確增加 `player2Score`（從第 2 輪實作）
- 但 `getScore()` 缺少 `0-1` 的判斷
- 需要加入新的 if 條件

**三角測量的價值**：
- 證明了目前的實作不夠完整
- 球員 1 和球員 2 需要對稱的處理
- 開始看出可能的模式（但還不抽象）

**下一步**：執行 `/tdd-pass` 讓測試通過

#### 🟢 Green - 讓測試通過

**策略**：Fake It（假實作）

**實作說明**：
加入第三個 if 判斷來處理 `0-1` 的情況：
```javascript
if (this.player1Score === 0 && this.player2Score === 1) {
  return 'Love-Fifteen'; // 0-15
}
```

**為什麼繼續用 Fake It？**
- 最快速的方式讓測試通過
- 和現有的風格一致（已經有兩個 if 判斷）
- 保持小步前進
- 現在有三個案例了（Rule of Three），重構階段可能會看出模式

**程式碼位置**：`src/TennisGame.js:59-61`

**關鍵程式碼**：
```javascript
getScore() {
  if (this.player1Score === 0 && this.player2Score === 0) {
    return 'Love-All'; // 0-0
  }

  if (this.player1Score === 1 && this.player2Score === 0) {
    return 'Fifteen-Love'; // 15-0
  }

  if (this.player1Score === 0 && this.player2Score === 1) {
    return 'Love-Fifteen'; // 0-15（新增！）
  }

  // 其他情況還沒處理
}
```

**測試結果**：✅ 通過！

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen (1 ms)

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

#### 🤔 反思

**這個實作明顯是假的嗎？**
- 是的！三個硬編碼的 if 判斷
- 每個 if 都對應一個特定的測試案例
- 完全沒有通用的邏輯

**三角測量成功了嗎？**
- ✅ 成功！驗證了 `wonPoint()` 對兩個球員都正確
- ✅ 證明了對稱性
- ✅ 現在有三個案例了（Rule of Three）

**開始看出模式了嗎？**
- 🤔 三個 if 都在比較 `player1Score` 和 `player2Score`
- 🤔 回傳的字串格式：`"{分數1}-{分數2}"`
- 🤔 可能需要一個函式把分數（0,1,2,3）轉換成網球術語（Love, Fifteen, Thirty, Forty）
- **但是**：還不要急著抽象！等重構階段再說

**有沒有重複的程式碼？**
- 是的！三個 if 的結構很類似
- 都在檢查 `player1Score` 和 `player2Score`
- 都回傳某種格式的字串
- **Rule of Three**：三個類似案例，是時候考慮抽象了

**下一步**：執行 `/tdd-clean` 重構

現在有三個案例了，可能會在重構階段看出需要抽象的模式！

#### 🔵 Refactor - 重構

**Rule of Three 觸發重構！**

經過三個測試案例，終於看出明顯的重複模式，是時候進行抽象了。

**識別出的重複**：

1. **三個硬編碼的 if 判斷**：
   ```javascript
   if (this.player1Score === 0 && this.player2Score === 0) return 'Love-All';
   if (this.player1Score === 1 && this.player2Score === 0) return 'Fifteen-Love';
   if (this.player1Score === 0 && this.player2Score === 1) return 'Love-Fifteen';
   ```

2. **測試和實作之間的重複**：
   - 分數 0 → "Love"（硬編碼）
   - 分數 1 → "Fifteen"（硬編碼）

3. **概念上的重複**：
   - 都在將數字分數轉換成網球術語
   - 都在組合兩個球員的分數字串

**重構內容**：

**重構 1：提取 `getScoreName()` 輔助函式**

**重構前**：
```javascript
getScore() {
  if (this.player1Score === 0 && this.player2Score === 0) {
    return 'Love-All';
  }
  if (this.player1Score === 1 && this.player2Score === 0) {
    return 'Fifteen-Love';
  }
  if (this.player1Score === 0 && this.player2Score === 1) {
    return 'Love-Fifteen';
  }
}
```

**重構後**：
```javascript
getScoreName(score) {
  if (score === 0) return 'Love';
  if (score === 1) return 'Fifteen';
  // 其他分數還沒處理
}

getScore() {
  // 平手的情況
  if (this.player1Score === this.player2Score) {
    return `${this.getScoreName(this.player1Score)}-All`;
  }

  // 不平手的情況
  const player1ScoreName = this.getScoreName(this.player1Score);
  const player2ScoreName = this.getScoreName(this.player2Score);
  return `${player1ScoreName}-${player2ScoreName}`;
}
```

**原因**：
- 消除硬編碼的重複（Love, Fifteen）
- 將"分數轉換"的責任獨立出來
- 更容易擴展（之後加入 Thirty, Forty 只需要修改一個地方）
- 程式碼更清楚：分成"平手"和"不平手"兩種邏輯

**重構優點**：
1. ✅ **消除重複**：分數術語（Love, Fifteen）只定義一次
2. ✅ **更通用**：可以處理任何分數組合，不需要為每個組合寫 if
3. ✅ **更清晰**：明確區分平手和不平手的邏輯
4. ✅ **易於擴展**：未來加入 Thirty, Forty 很容易

**測試狀態**：✅ 持續通過

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

**Kent Beck 的 Rule of Three 實踐**：
> "等到有三個類似的案例時，才進行抽象。"

我們做到了：
- 第 1 個案例：忍住不抽象
- 第 2 個案例：還是忍住
- **第 3 個案例**：模式清楚了，進行抽象！

**設計演進**：
```
重構前：
- 三個獨立的 if 判斷
- 每個都硬編碼分數術語
- 測試和實作之間有重複

重構後：
- 提取 getScoreName() 輔助函式
- 分數術語集中管理
- 平手/不平手邏輯分離
- 更容易擴展到其他分數
```

**下一步**：執行 `/tdd-reflect` 反思這一輪

### 第 3 輪完成 - 2025-10-15 23:30

#### 💭 回顧與學習

**這一輪做了什麼**
- 🔴 Red：寫了第三個測試「球員 2 得一分 → Love-Fifteen」（三角測量）
- 🟢 Green：加入第三個 if 判斷處理 `0-1` 情況
- 🔵 **Refactor**：**第一次真正的重構！** 提取 `getScoreName()` 輔助函式

**學到了什麼**
- ✅ **Rule of Three 真的有效！** 等到第三個案例才抽象，模式非常清楚
- ✅ **三角測量的價值**：驗證了 `wonPoint()` 對兩個球員的對稱性
- ✅ **忍耐的重要性**：前兩輪忍住不抽象是正確的決定
- ✅ **重構的時機**：測試通過後的綠燈是重構的最佳時機
- ✅ **小步重構 + 頻繁測試**：每次改變後立即測試，保持綠燈
- ✅ **由測試驅動的設計**：設計真的是"浮現"出來的，不是預先規劃的

**設計如何演進**

**重構前**：
```javascript
getScore() {
  if (player1Score === 0 && player2Score === 0) return 'Love-All';
  if (player1Score === 1 && player2Score === 0) return 'Fifteen-Love';
  if (player1Score === 0 && player2Score === 1) return 'Love-Fifteen';
}
```
- 三個獨立的硬編碼 if
- 大量重複（Love, Fifteen）
- 難以擴展

**重構後**：
```javascript
getScoreName(score) {
  if (score === 0) return 'Love';
  if (score === 1) return 'Fifteen';
}

getScore() {
  if (player1Score === player2Score) {
    return `${getScoreName(player1Score)}-All`;
  }
  return `${getScoreName(player1Score)}-${getScoreName(player2Score)}`;
}
```
- 分數術語集中在 `getScoreName()`
- 平手/不平手邏輯分離
- 通用化，易於擴展
- **更好的設計從重構中浮現！**

**目前的進度感覺**
- 🎉 非常順利！體驗到 Kent Beck TDD 的精髓
- 😊 重構後程式碼更清晰、更優雅
- 💡 理解了為什麼要等三個案例才抽象
- 🚀 準備好繼續前進，加入更多分數

#### 🎯 下一個測試的思考

**現在該測試什麼？**

經過重構，設計已經更通用了。讓我想幾個選項：

##### 選項 1：球員 1 得兩分 → "Thirty-Love"
```javascript
test('球員 1 得兩分後，分數應該是 Thirty-Love', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Thirty-Love');
});
```
**分析**：
- ✅ 自然的延續（0, 1, 2...）
- ✅ 會逼出 `getScoreName(2)` → "Thirty"
- ✅ 驗證重構後的設計是否有效
- ✅ 保持簡單

##### 選項 2：雙方各得一分 → "Fifteen-All"
```javascript
test('雙方各得一分後，分數應該是 Fifteen-All', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Fifteen-All');
});
```
**分析**：
- ✅ 測試平手的情況（"All" 邏輯）
- ✅ 驗證重構是否正確
- ⚠️ 步伐稍大（兩次得分）
- 🤔 "Love-All" 已經測過平手了

##### 選項 3：球員 1 得三分 → "Forty-Love"
```javascript
test('球員 1 得三分後，分數應該是 Forty-Love', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Forty-Love');
});
```
**分析**：
- ✅ 延續分數序列（0, 1, 2, 3）
- ⚠️ 步伐較大（跳過 2）
- ⚠️ 三次 `wonPoint()` 呼叫

#### 💡 決定：選項 1 - 球員 1 得兩分

**為什麼選這個？**
- **自然延續**：0 → 1 → 2，保持小步前進
- **驗證重構**：測試 `getScoreName()` 是否容易擴展
- **簡單直接**：只需加入 `Thirty` 的對應
- **保持節奏**：不要跳太快

**預期會發生什麼**
1. 測試會失敗：`getScoreName(2)` 目前回傳 `undefined`
2. 在 `getScoreName()` 加入：`if (score === 2) return 'Thirty';`
3. 測試通過！
4. 驗證重構帶來的價值：只需改一個地方

**重構的價值將會顯現**：
- 重構前：需要加很多個 if 判斷每種組合
- 重構後：只需在 `getScoreName()` 加一行

#### 📝 下一步

執行 `/tdd-next-test` 寫第四個測試（球員 1 得兩分）

---

### 第 4 輪 - 2025-10-15 23:35

#### 🤔 想法

**驗證重構的價值！**

這個測試的目的是驗證第 3 輪的重構是否真的讓擴展變得容易。

**為什麼要寫這個測試？**
- 測試分數序列的延續（0 → 1 → 2）
- 驗證 `getScoreName()` 輔助函式是否容易擴展
- 證明重構的價值：只需加一行就能支持新分數

**從上一輪學到什麼？**
- Rule of Three 真的有效
- 重構後的設計更通用
- 期待這次實作會很簡單

**信心程度**：高
- 設計已經很清楚了
- 知道只需要在 `getScoreName()` 加一行
- 這次會體驗到重構帶來的好處

#### 🔴 Red - 寫測試

**測試名稱**：球員 1 得兩分後，分數應該是 Thirty-Love

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('球員 1 得兩分後，分數應該是 Thirty-Love', () => {
  // 【測試目的】：驗證重構後的設計是否容易擴展

  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');  // 第一分
  game.wonPoint('player1');  // 第二分
  const score = game.getScore();
  expect(score).toBe('Thirty-Love');  // 30-0
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
expect(received).toBe(expected)

Expected: "Thirty-Love"
Received: "undefined-Love"

  > 84 |     expect(score).toBe('Thirty-Love');
       |                   ^
```

**失敗原因**：
- `getScoreName(2)` 回傳 `undefined`
- 我們還沒有處理分數 2 的情況
- `getScore()` 組合出 `"undefined-Love"`

**分析**：
- 這是預期的失敗！
- `player1Score` 正確累積到 2
- `getScore()` 邏輯正確呼叫 `getScoreName(2)`
- 只是 `getScoreName()` 還沒處理 2 的情況

**重構價值即將顯現**：
- 重構前：需要加很多個 if 判斷（`2-0`, `0-2`, `2-1`, `1-2`, `2-2`...）
- 重構後：只需在 `getScoreName()` 加一行！

**下一步**：執行 `/tdd-pass` 讓測試通過

只需要加一行程式碼！這就是重構的價值。

#### 🟢 Green - 讓測試通過

**策略**：Obvious Implementation（明顯實作）

**為什麼用 Obvious Implementation？**
- 解決方案非常明顯
- 信心非常高
- 設計已經驗證過了（經過第 3 輪重構）
- 不需要 Fake It 或三角測量

**實作說明**：

只加了**一行程式碼**：
```javascript
if (score === 2) return 'Thirty';
```

就是這樣！完全不需要修改 `getScore()` 的邏輯。

**程式碼位置**：`src/TennisGame.js:49`

**完整的 getScoreName()**：
```javascript
getScoreName(score) {
  if (score === 0) return 'Love';
  if (score === 1) return 'Fifteen';
  if (score === 2) return 'Thirty';  // 【新增】：只需加一行！
  // 其他分數還沒處理（3 → Forty）
}
```

**測試結果**：✅ 全部通過！

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen
    ✓ 球員 1 得兩分後，分數應該是 Thirty-Love (1 ms)

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```

#### 🎉 重構的價值得到驗證！

**對比：如果沒有重構**

重構前需要加入的程式碼：
```javascript
// 至少需要加 5 個新的 if 判斷
if (player1Score === 2 && player2Score === 0) return 'Thirty-Love';
if (player1Score === 0 && player2Score === 2) return 'Love-Thirty';
if (player1Score === 2 && player2Score === 1) return 'Thirty-Fifteen';
if (player1Score === 1 && player2Score === 2) return 'Fifteen-Thirty';
if (player1Score === 2 && player2Score === 2) return 'Thirty-All';
// 還可能有更多組合...
```

**重構後只需要**：
```javascript
if (score === 2) return 'Thirty';  // 一行！
```

**效益對比**：
- 重構前：5+ 行程式碼，處理所有 2 分的組合
- 重構後：1 行程式碼，自動處理所有組合
- **投資報酬率**：超過 5 倍！

#### 🤔 反思

**重構真的值得嗎？**
- ✅ **絕對值得！** 這一輪只用 1 行就完成了
- ✅ 自動支援所有組合（2-0, 0-2, 2-1, 1-2, 2-2）
- ✅ 程式碼更清晰、更容易理解
- ✅ 未來加入 Forty 也只需要一行

**為什麼這次這麼簡單？**
- 第 3 輪的重構建立了正確的抽象
- `getScoreName()` 集中管理分數轉換
- `getScore()` 的邏輯保持不變

**Kent Beck 的智慧**：
> "重構不是為了重構，而是為了讓下一個改變更容易。"

我們在第 3 輪的重構，讓第 4 輪變得非常簡單！

**下一步**：執行 `/tdd-clean` 檢查是否需要重構

#### 🔵 Refactor - 重構檢查

**檢查清單**：

✅ **有重複的程式碼嗎？**
- `getScoreName()` 的三個 if 判斷結構類似
- 但這是必要的映射邏輯，不算重複
- 沒有明顯的程式碼重複

✅ **有硬編碼的值嗎？**
- 有！"Love", "Fifteen", "Thirty"
- **但是**：這些是網球規則，不是可變的值
- 這種領域知識的硬編碼是合理的

✅ **命名清楚嗎？**
- `getScoreName()` ✓ 清楚表達意圖
- `getScore()` ✓ 清楚
- `wonPoint()` ✓ 清楚
- `player1Score`, `player2Score` ✓ 清楚

✅ **函式太長嗎？**
- `constructor`: 4 行 ✓
- `wonPoint()`: 5 行 ✓
- `getScoreName()`: 5 行 ✓
- `getScore()`: 8 行 ✓

✅ **有不必要的複雜度嗎？**
- 沒有。程式碼簡單、清晰。

✅ **設計是否清晰？**
- ✅ 責任分離清楚：
  - `getScoreName()`: 分數轉換
  - `getScore()`: 組合邏輯
  - `wonPoint()`: 記錄得分

**重構決定**：
- **不需要重構**
- 程式碼已經很清晰
- 第 3 輪的重構設計持續發揮價值
- 這一輪只是簡單擴展，沒有引入新問題

**為什麼不需要重構？**
1. 上一輪的重構建立了良好的結構
2. 這一輪的改變（加一行）沒有破壞設計
3. 程式碼保持簡單、清晰
4. 沒有新的重複或異味出現

**重構投資持續回報**：
- 第 3 輪重構一次
- 第 4 輪免費獲益（只加一行）
- 未來加入 Forty 也只需一行
- **這就是好設計的價值！**

**測試狀態**：✅ 持續通過

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen
    ✓ 球員 1 得兩分後，分數應該是 Thirty-Love

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```

**下一步**：執行 `/tdd-reflect` 反思這一輪

### 第 4 輪完成 - 2025-10-15 23:45

#### 💭 回顧與學習

**這一輪做了什麼**
- 🔴 Red：寫了第四個測試「球員 1 得兩分 → Thirty-Love」
- 🟢 Green：**只加了一行**程式碼就完成了！
- 🔵 Refactor：不需要重構，設計持續穩定

**學到了什麼**
- ✅ **重構的投資報酬率得到驗證！** 第 3 輪的重構讓第 4 輪只需加一行
- ✅ **Obvious Implementation 的使用時機**：當設計已經驗證、解決方案明顯時
- ✅ **好設計的複利效應**：一次重構，持續受益
- ✅ **測試驅動設計的威力**：設計真的是從測試中"浮現"出來的
- ✅ **Kent Beck 的智慧**："重構不是為了重構，而是為了讓下一個改變更容易"

**設計如何演進**

**這一輪的改變**：
```javascript
// 只加了一行！
getScoreName(score) {
  if (score === 0) return 'Love';
  if (score === 1) return 'Fifteen';
  if (score === 2) return 'Thirty';  // ← 新增
}
```

**自動支援的組合**：
- 2-0 → "Thirty-Love" ✅
- 0-2 → "Love-Thirty" ✅
- 2-1 → "Thirty-Fifteen" ✅
- 1-2 → "Fifteen-Thirty" ✅
- 2-2 → "Thirty-All" ✅

**不需要為每種組合寫測試！** 這就是好設計的價值。

**對比：如果沒有第 3 輪的重構**

需要加入的程式碼：
```javascript
if (player1Score === 2 && player2Score === 0) return 'Thirty-Love';
if (player1Score === 0 && player2Score === 2) return 'Love-Thirty';
if (player1Score === 2 && player2Score === 1) return 'Thirty-Fifteen';
if (player1Score === 1 && player2Score === 2) return 'Fifteen-Thirty';
if (player1Score === 2 && player2Score === 2) return 'Thirty-All';
// 5+ 行程式碼
```

重構後：
```javascript
if (score === 2) return 'Thirty';  // 1 行！
```

**投資報酬率：超過 5 倍！**

**目前的進度感覺**
- 🎉 非常順利！體驗到重構投資的回報
- 😊 程式碼保持簡潔、清晰
- 💡 理解了為什麼 Kent Beck 強調"讓下一個改變更容易"
- 🚀 信心滿滿，準備繼續前進

#### 🎯 完整的 TDD 旅程回顧

**第 1 輪**：Fake It - 硬編碼 "Love-All"
- 建立基本結構

**第 2 輪**：Fake It - 加入 wonPoint() 和計分追蹤
- 開始有真正的邏輯

**第 3 輪**：Fake It + **重構** ✨
- **達成 Rule of Three**
- **提取 getScoreName() 輔助函式**
- **建立正確的抽象**

**第 4 輪**：Obvious Implementation + **收穫**
- **只加一行程式碼**
- **自動支援所有組合**
- **驗證重構的價值**

這四輪完美展示了 Kent Beck TDD 的精髓！

#### 🎯 下一個測試的思考

**現在該測試什麼？**

有幾個選擇：

##### 選項 1：繼續延續分數序列 → 測試 Forty
```javascript
test('球員 1 得三分後，分數應該是 Forty-Love', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Forty-Love');
});
```
**分析**：
- ✅ 自然延續（0, 1, 2, 3）
- ✅ 繼續驗證設計的擴展性
- ✅ 預期也只需加一行

##### 選項 2：測試平手情況
```javascript
test('雙方各得一分後，分數應該是 Fifteen-All', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Fifteen-All');
});
```
**分析**：
- ✅ 驗證平手邏輯
- 🤔 但 "Love-All" 已經測過平手了
- 🤔 可能不會發現新問題

##### 選項 3：測試更複雜的分數組合
```javascript
test('球員 1 得兩分，球員 2 得一分', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Thirty-Fifteen');
});
```
**分析**：
- ✅ 驗證不同組合
- 🤔 但設計應該已經自動支援了
- 🤔 可能不會逼出新的實作

#### 💡 決定：選項 1 - 測試 Forty

**為什麼選這個？**
- **自然延續**：完成基本分數序列（Love, Fifteen, Thirty, Forty）
- **保持簡單**：繼續驗證設計的擴展性
- **預期收穫**：再次體驗"只加一行"的威力
- **接近轉折點**：完成 Forty 後，接下來是 Deuce、Advantage 等更複雜的規則

**預期會發生什麼**
1. 測試會失敗：`getScoreName(3)` 回傳 `undefined`
2. 加入 `if (score === 3) return 'Forty';`
3. 測試通過！
4. 完成基本分數序列

**下一步的轉折點**：
完成 Forty 後，需要處理特殊規則：
- Deuce（雙方都 40）
- Advantage（Deuce 後領先）
- Win（領先 2 分以上）

#### 📝 下一步

執行 `/tdd-next-test` 寫第五個測試（球員 1 得三分）

完成基本分數序列後，就要面對網球計分的特殊規則了！

---

### 第 5 輪 - 2025-10-15 23:50

#### 🤔 想法

**繼續驗證重構的價值！**

完成基本分數序列的最後一步：Forty（40 分）。

**為什麼要寫這個測試？**
- 完成基本分數序列（Love, Fifteen, Thirty, Forty）
- 再次驗證 `getScoreName()` 的擴展性
- 預期也只需加一行程式碼
- 完成 Forty 後就要面對特殊規則（Deuce, Advantage, Win）

**從上一輪學到什麼？**
- 重構的投資持續回報
- 只需加一行就能支持新分數
- 設計保持簡單、清晰

**信心程度**：非常高
- 設計已經驗證過兩次（Fifteen, Thirty）
- 知道只需要在 `getScoreName()` 加一行
- 這次會再次體驗重構的好處

#### 🔴 Red - 寫測試

**測試名稱**：球員 1 得三分後，分數應該是 Forty-Love

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('球員 1 得三分後，分數應該是 Forty-Love', () => {
  // 【測試目的】：完成基本分數序列（Love, Fifteen, Thirty, Forty）

  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');  // 第一分
  game.wonPoint('player1');  // 第二分
  game.wonPoint('player1');  // 第三分
  const score = game.getScore();
  expect(score).toBe('Forty-Love');  // 40-0
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
expect(received).toBe(expected)

Expected: "Forty-Love"
Received: "undefined-Love"

  > 107 |     expect(score).toBe('Forty-Love');
       |                   ^
```

**失敗原因**：
- `getScoreName(3)` 回傳 `undefined`
- 我們還沒有處理分數 3 的情況
- `getScore()` 組合出 `"undefined-Love"`

**分析**：
- 這是預期的失敗！
- `player1Score` 正確累積到 3
- `getScore()` 邏輯正確呼叫 `getScoreName(3)`
- 只是 `getScoreName()` 還沒處理 3 的情況
- 和第 4 輪一模一樣的模式

**重構價值再次驗證中**：
- 只需在 `getScoreName()` 加一行
- 自動支援所有 Forty 的組合（3-0, 0-3, 3-1, 1-3, 3-2, 2-3, 3-3）

**下一步**：執行 `/tdd-pass` 讓測試通過

再次只需要加一行程式碼！重構的價值持續顯現。

#### 🟢 Green - 讓測試通過

**策略**：Obvious Implementation（明顯實作）

**為什麼用 Obvious Implementation？**
- 解決方案非常明顯
- 信心非常高
- 設計已經驗證過三次了（Fifteen, Thirty, Forty）
- 不需要 Fake It 或三角測量

**實作說明**：

只加了**一行程式碼**：
```javascript
if (score === 3) return 'Forty';
```

就是這樣！完全不需要修改 `getScore()` 的邏輯。

**程式碼位置**：`src/TennisGame.js:51`

**完整的 getScoreName()**：
```javascript
getScoreName(score) {
  if (score === 0) return 'Love';
  if (score === 1) return 'Fifteen';
  if (score === 2) return 'Thirty';
  if (score === 3) return 'Forty';  // 【新增】：只需加一行！
  // 其他分數還沒處理
}
```

**測試結果**：✅ 全部通過！

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen
    ✓ 球員 1 得兩分後，分數應該是 Thirty-Love
    ✓ 球員 1 得三分後，分數應該是 Forty-Love

Test Suites: 1 passed, 1 total
Tests:       5 passed, 5 total
```

#### 🎉 重構的價值再次得到驗證！

**對比：如果沒有重構**

重構前需要加入的程式碼：
```javascript
// 至少需要加 7 個新的 if 判斷
if (player1Score === 3 && player2Score === 0) return 'Forty-Love';
if (player1Score === 0 && player2Score === 3) return 'Love-Forty';
if (player1Score === 3 && player2Score === 1) return 'Forty-Fifteen';
if (player1Score === 1 && player2Score === 3) return 'Fifteen-Forty';
if (player1Score === 3 && player2Score === 2) return 'Forty-Thirty';
if (player1Score === 2 && player2Score === 3) return 'Thirty-Forty';
if (player1Score === 3 && player2Score === 3) return 'Forty-All';
// 7+ 行程式碼
```

**重構後只需要**：
```javascript
if (score === 3) return 'Forty';  // 一行！
```

**效益對比**：
- 重構前：7+ 行程式碼，處理所有 3 分的組合
- 重構後：1 行程式碼，自動處理所有組合
- **投資報酬率**：超過 7 倍！

**自動支援的組合**：
- 3-0 → "Forty-Love" ✅
- 0-3 → "Love-Forty" ✅
- 3-1 → "Forty-Fifteen" ✅
- 1-3 → "Fifteen-Forty" ✅
- 3-2 → "Forty-Thirty" ✅
- 2-3 → "Thirty-Forty" ✅
- 3-3 → "Forty-All" ✅（但實際上應該是 "Deuce"，這是下一步的挑戰）

#### 🤔 反思

**重構的價值持續驗證**：
- ✅ **第 4 輪**：加一行支援 Thirty（投資報酬率 5 倍）
- ✅ **第 5 輪**：加一行支援 Forty（投資報酬率 7 倍）
- ✅ 第 3 輪的重構讓後續兩輪都變得極其簡單
- ✅ 這就是 Kent Beck 說的"讓下一個改變更容易"

**基本分數序列完成！**
- Love (0) ✅
- Fifteen (1) ✅
- Thirty (2) ✅
- Forty (3) ✅

**下一步的轉折點**：
- 🚨 注意到了嗎？`3-3` 會顯示 "Forty-All"，但網球規則應該是 "Deuce"
- 🚨 這是網球計分的特殊規則開始的地方
- 🚨 接下來需要處理：Deuce、Advantage、Win

**Kent Beck 的智慧再次驗證**：
> "重構不是為了重構，而是為了讓下一個改變更容易。"

我們在第 3 輪投資的重構，在第 4、5 輪持續獲得回報！

**下一步**：執行 `/tdd-clean` 檢查是否需要重構

#### 🔵 Refactor - 重構檢查

**檢查清單**：

✅ **有重複的程式碼嗎？**
- `getScoreName()` 的四個 if 判斷結構類似
- 但這是必要的映射邏輯（領域知識），不算重複
- 沒有明顯的程式碼重複

✅ **有硬編碼的值嗎？**
- 有！"Love", "Fifteen", "Thirty", "Forty"
- **但是**：這些是網球規則（領域知識），不是可變的值
- 這種領域知識的硬編碼是合理的

✅ **命名清楚嗎？**
- `getScoreName()` ✓ 清楚表達意圖
- `getScore()` ✓ 清楚
- `wonPoint()` ✓ 清楚
- `player1Score`, `player2Score` ✓ 清楚

✅ **函式太長嗎？**
- `constructor`: 4 行 ✓
- `wonPoint()`: 5 行 ✓
- `getScoreName()`: 6 行 ✓
- `getScore()`: 8 行 ✓

✅ **有不必要的複雜度嗎？**
- 沒有。程式碼簡單、清晰。

✅ **設計是否清晰？**
- ✅ 責任分離清楚：
  - `getScoreName()`: 分數轉換
  - `getScore()`: 組合邏輯
  - `wonPoint()`: 記錄得分

**重構決定**：
- **不需要重構**
- 程式碼已經很清晰
- 第 3 輪的重構設計持續發揮價值
- 這一輪只是簡單擴展（加一行），沒有引入新問題
- 設計保持穩定、簡潔

**為什麼不需要重構？**
1. 上一輪（第 3 輪）的重構建立了良好的結構
2. 第 4、5 輪的改變（各加一行）沒有破壞設計
3. 程式碼保持簡單、清晰
4. 沒有新的重複或異味出現
5. 基本分數序列（Love, Fifteen, Thirty, Forty）已完整實作

**重構投資的持續回報**：
- 第 3 輪：重構一次（提取 `getScoreName()`）
- 第 4 輪：免費獲益（只加一行）- ROI 5x
- 第 5 輪：持續獲益（只加一行）- ROI 7x
- **這就是好設計的複利效應！**

**測試狀態**：✅ 持續通過

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen
    ✓ 球員 1 得兩分後，分數應該是 Thirty-Love
    ✓ 球員 1 得三分後，分數應該是 Forty-Love

Test Suites: 1 passed, 1 total
Tests:       5 passed, 5 total
```

**下一步**：執行 `/tdd-reflect` 反思這一輪，決定下一個測試

### 第 5 輪完成 - 2025-10-15 23:55

#### 💭 回顧與學習

**這一輪做了什麼**
- 🔴 Red：寫了第五個測試「球員 1 得三分 → Forty-Love」
- 🟢 Green：**只加了一行**程式碼就完成了！（再次）
- 🔵 Refactor：不需要重構，設計持續穩定

**學到了什麼**
- ✅ **重構投資的複利效應再次驗證！** 第 3 輪的重構讓第 5 輪也只需加一行
- ✅ **好設計的持續回報**：第 4、5 輪都只需加一行，ROI 分別是 5x 和 7x
- ✅ **Obvious Implementation 越來越自然**：當設計穩定後，信心自然增加
- ✅ **基本分數序列完成**：Love, Fifteen, Thirty, Forty 全部實作完成
- ✅ **即將面對轉折點**：基本分數已完成，接下來要處理特殊規則

**設計如何演進**

**這一輪的改變**：
```javascript
// 只加了一行！
getScoreName(score) {
  if (score === 0) return 'Love';
  if (score === 1) return 'Fifteen';
  if (score === 2) return 'Thirty';
  if (score === 3) return 'Forty';  // ← 新增
}
```

**自動支援的組合**（不需要額外測試）：
- 3-0 → "Forty-Love" ✅
- 0-3 → "Love-Forty" ✅
- 3-1 → "Forty-Fifteen" ✅
- 1-3 → "Fifteen-Forty" ✅
- 3-2 → "Forty-Thirty" ✅
- 2-3 → "Thirty-Forty" ✅
- 3-3 → "Forty-All" ✅（但網球規則應該是 "Deuce"！）

**目前的進度感覺**
- 🎉 非常順利！再次體驗到重構投資的回報
- 😊 程式碼保持簡潔、清晰
- 💡 深刻理解了 Kent Beck 的"讓下一個改變更容易"
- 🚨 **即將遇到轉折點**：基本分數完成，特殊規則即將開始
- 🤔 **發現設計問題**：3-3 會顯示 "Forty-All"，但應該是 "Deuce"

#### 🎯 完整的 TDD 旅程回顧（第 1-5 輪）

**第 1 輪**：Fake It - 硬編碼 "Love-All"
- 建立基本結構
- 快速得到第一個綠燈

**第 2 輪**：Fake It - 加入 wonPoint() 和計分追蹤
- 開始有真正的邏輯
- 繼續用假實作

**第 3 輪**：Fake It + **重構** ✨ ⭐
- **達成 Rule of Three**
- **提取 getScoreName() 輔助函式**
- **建立正確的抽象**
- **投資點：這一輪的重構是關鍵！**

**第 4 輪**：Obvious Implementation + **收穫**
- **只加一行程式碼**
- **自動支援所有 Thirty 組合**
- **ROI 5x**

**第 5 輪**：Obvious Implementation + **持續收穫**
- **只加一行程式碼**
- **自動支援所有 Forty 組合**
- **ROI 7x**
- **基本分數序列完成**

**重構投資的複利效應**：
```
第 3 輪：投資（重構）
    ↓
第 4 輪：回報 5x（只需 1 行 vs 5+ 行）
    ↓
第 5 輪：回報 7x（只需 1 行 vs 7+ 行）
    ↓
未來：持續回報...
```

這完美展示了 Kent Beck TDD 的精髓！

#### 🎯 下一個測試的思考

**現在到了關鍵轉折點！**

基本分數序列（Love, Fifteen, Thirty, Forty）已經完成，接下來要處理網球計分的**特殊規則**：
- Deuce（雙方都 40 分）
- Advantage（Deuce 後領先 1 分）
- Win（領先 2 分以上贏得比賽）

**發現的問題**：
- 目前 `3-3` 會顯示 "Forty-All"
- 但網球規則應該是 "Deuce"
- 這是第一個特殊規則！

讓我思考幾個選項：

##### 選項 1：測試 Deuce（雙方都三分）
```javascript
test('雙方各得三分後，分數應該是 Deuce', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player2');
  game.wonPoint('player2');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Deuce');
});
```

**分析**：
- ✅ 自然的下一步（基本分數完成，開始特殊規則）
- ✅ 會逼出 Deuce 的特殊處理
- ✅ 這是網球計分的核心規則
- ⚠️ 需要修改平手邏輯（目前是 "{score}-All"）

##### 選項 2：測試更簡單的平手（驗證現有邏輯）
```javascript
test('雙方各得一分後，分數應該是 Fifteen-All', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Fifteen-All');
});
```

**分析**：
- ✅ 驗證平手邏輯是否正確
- 🤔 但設計應該已經自動支援了
- 🤔 可能不會逼出新的實作
- 🤔 比較像是確認測試，不是驅動測試

##### 選項 3：測試球員 1 得四分贏得比賽
```javascript
test('球員 1 得四分後，應該贏得比賽', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Win for player1');
});
```

**分析**：
- ✅ 測試贏得比賽的情況
- ⚠️ 步伐較大（跳過 Deuce 和 Advantage）
- ⚠️ 可能需要處理多個規則
- 🤔 Kent Beck 建議小步前進

#### 💡 決定：選項 1 - 測試 Deuce

**為什麼選這個？**
- **自然延續**：基本分數完成，開始特殊規則
- **小步前進**：先處理 Deuce，再處理 Advantage 和 Win
- **核心規則**：Deuce 是網球計分的核心特殊規則
- **會揭示設計問題**：目前的 "-All" 邏輯需要修改
- **保持 Kent Beck 的節奏**：不要跳太大步

**預期會發生什麼**
1. 測試會失敗：目前 `3-3` 會顯示 "Forty-All"，但期待 "Deuce"
2. 需要修改 `getScore()` 的平手邏輯
3. 可能需要特殊處理：當雙方都 >= 3 分且平手時，顯示 "Deuce"
4. 這會是設計的轉折點！

**設計挑戰**：
- 目前的平手邏輯：`${getScoreName(score)}-All`
- 但 Deuce 不是 "Forty-All"
- 需要特殊判斷：當 `score >= 3 && 平手` 時 → "Deuce"
- 這是第一次需要打破簡單的模式！

**Kent Beck 的提醒**：
> "當你不知道下一步時，寫一個你知道答案的測試。"

我知道 3-3 應該是 "Deuce"，這是明確的網球規則。

#### 📝 下一步

執行 `/tdd-next-test` 寫第六個測試（Deuce）

**心理準備**：
- 這個測試會挑戰目前的設計
- 可能需要重構平手邏輯
- 這是正常的！設計從測試中演進
- 保持小步前進

---

### 第 6 輪 - 2025-10-16 00:00

#### 🤔 想法

**關鍵轉折點：從基本分數到特殊規則！**

基本分數序列（Love, Fifteen, Thirty, Forty）已經完成，現在要開始處理網球計分的特殊規則。

**為什麼要寫這個測試？**
- 完成基本分數後的自然延續
- Deuce 是網球計分的第一個特殊規則
- 目前的設計會顯示 "Forty-All"，但正確應該是 "Deuce"
- 這個測試會揭示目前平手邏輯的限制

**從上一輪學到什麼？**
- 重構的投資持續回報（第 4、5 輪都只需加一行）
- 設計保持簡單、穩定
- 基本分數序列實作完成
- 即將面對更複雜的規則

**信心程度**：中等
- 知道需要特殊處理 Deuce
- 但不確定最好的實作方式
- 可能需要修改平手邏輯
- 這是設計演進的自然過程

#### 🔴 Red - 寫測試

**測試名稱**：雙方各得三分後，分數應該是 Deuce

**策略思考**：
這個測試會挑戰目前的設計，因為：
1. 目前平手邏輯：`${getScoreName(score)}-All`
2. 這對 0-0, 1-1, 2-2 都正確
3. 但 3-3 應該是 "Deuce"，不是 "Forty-All"
4. 需要特殊判斷：當 `score >= 3 && 平手` 時

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('雙方各得三分後，分數應該是 Deuce', () => {
  // 【測試目的】：引入網球計分的第一個特殊規則 - Deuce

  const game = new TennisGame('player1', 'player2');

  // 雙方各得三分（交替得分）
  game.wonPoint('player1');
  game.wonPoint('player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  game.wonPoint('player1');
  game.wonPoint('player2');

  const score = game.getScore();

  // 雙方都 40 分（3-3）時，應該是 "Deuce"
  expect(score).toBe('Deuce');
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
expect(received).toBe(expected)

Expected: "Deuce"
Received: "Forty-All"

  > 133 |     expect(score).toBe('Deuce');
       |                   ^
```

**失敗原因**：
- `player1Score === 3 && player2Score === 3`（平手）
- 目前的平手邏輯回傳：`${getScoreName(3)}-All` = "Forty-All"
- 但網球規則應該回傳："Deuce"
- 這是預期的失敗！

**分析**：
- 這是第一次遇到基本模式不夠用的情況
- 目前的平手邏輯對 0-0, 1-1, 2-2 正確
- 但對 3-3 需要特殊處理
- 這揭示了設計需要演進的地方

**設計挑戰揭示**：
```javascript
// 目前的平手邏輯
if (this.player1Score === this.player2Score) {
  return `${this.getScoreName(this.player1Score)}-All`;
}
// 對 3-3 會回傳 "Forty-All"，但應該是 "Deuce"
```

**下一步**：執行 `/tdd-pass` 讓測試通過

需要修改平手邏輯，加入特殊判斷：
- 當 `score >= 3 && 平手` 時 → "Deuce"
- 其他平手 → 原本的邏輯

#### 🟢 Green - 讓測試通過

**策略**：Obvious Implementation（明顯實作）

**為什麼用 Obvious Implementation？**
- 解決方案很明確：需要在平手邏輯中加入特殊判斷
- 信心程度中等：知道要做什麼，但這是第一次修改核心邏輯
- 不需要 Fake It：邏輯清楚
- 不需要三角測量：規則明確

**實作說明**：

在平手邏輯中加入 Deuce 的特殊判斷：

```javascript
if (this.player1Score === this.player2Score) {
  // 【特殊規則】：雙方都 >= 3 分且平手時，顯示 "Deuce"
  if (this.player1Score >= 3) {
    return 'Deuce';
  }
  return `${this.getScoreName(this.player1Score)}-All`;
}
```

**改變的地方**：
- 在平手判斷內部加入嵌套的 if
- 檢查 `player1Score >= 3`（因為平手，所以只需檢查一個）
- 如果是，回傳 "Deuce"
- 否則，使用原本的 "-All" 邏輯

**程式碼位置**：`src/TennisGame.js:65-71`

**完整的 getScore() 方法**：
```javascript
getScore() {
  // 平手的情況
  if (this.player1Score === this.player2Score) {
    // 【特殊規則】：雙方都 >= 3 分且平手時，顯示 "Deuce"
    if (this.player1Score >= 3) {
      return 'Deuce';
    }
    return `${this.getScoreName(this.player1Score)}-All`;
  }

  // 不平手的情況
  const player1ScoreName = this.getScoreName(this.player1Score);
  const player2ScoreName = this.getScoreName(this.player2Score);
  return `${player1ScoreName}-${player2ScoreName}`;
}
```

**測試結果**：✅ 全部通過！

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen
    ✓ 球員 1 得兩分後，分數應該是 Thirty-Love
    ✓ 球員 1 得三分後，分數應該是 Forty-Love
    ✓ 雙方各得三分後，分數應該是 Deuce (1 ms)

Test Suites: 1 passed, 1 total
Tests:       6 passed, 6 total
```

#### 🎉 設計成功演進！

**關鍵時刻**：
- 這是第一次需要修改核心邏輯（平手判斷）
- 不是單純擴展（像之前加 Thirty、Forty）
- 而是在現有邏輯中加入特殊情況
- 設計從測試中自然演進！

**支援的情況**：
- 0-0 → "Love-All" ✅（原本的邏輯）
- 1-1 → "Fifteen-All" ✅（原本的邏輯）
- 2-2 → "Thirty-All" ✅（原本的邏輯）
- 3-3 → "Deuce" ✅（新加的特殊規則）
- 4-4, 5-5... → "Deuce" ✅（自動支援）

**為什麼用 `>= 3` 而不是 `=== 3`？**
- 網球規則：任何時候雙方都達到 40 分以上且平手，都是 Deuce
- 所以 4-4, 5-5, 6-6... 都應該顯示 "Deuce"
- 使用 `>= 3` 讓實作更通用

#### 🤔 反思

**這個實作是真實作嗎？**
- 是的！這次不是假實作或硬編碼
- 實作了真正的 Deuce 規則
- 使用 `>= 3` 讓它通用化

**設計如何演進？**
- 之前：簡單的平手邏輯（`-All`）
- 現在：加入特殊情況判斷（Deuce）
- 設計變得更豐富，但仍然簡單

**需要下一個測試嗎？**
- 是的！還有更多網球規則：
  - Advantage（Deuce 後領先 1 分）
  - Win（領先 2 分以上）
- 但先重構，保持程式碼清潔

**有沒有重複或異味？**
- 嵌套的 if 判斷（if 裡面有 if）
- 但目前還算清楚
- 可能在重構階段檢查是否需要改善

**Kent Beck 的智慧**：
> "讓測試驅動設計，不要預先設計。"

我們沒有一開始就設計 Deuce，而是讓測試自然逼出這個需求。

**下一步**：執行 `/tdd-clean` 檢查是否需要重構

#### 🔵 Refactor - 重構檢查

**檢查清單**：

✅ **有重複的程式碼嗎？**
- 沒有明顯的程式碼重複
- `getScoreName()` 的四個 if 判斷是必要的映射邏輯（領域知識）

✅ **有硬編碼的值嗎？**
- 有！"Love", "Fifteen", "Thirty", "Forty", "Deuce"
- **但是**：這些都是網球規則（領域知識），不是可變的值
- 這種領域知識的硬編碼是合理的

✅ **命名清楚嗎？**
- `getScoreName()` ✓ 清楚表達意圖
- `getScore()` ✓ 清楚
- `wonPoint()` ✓ 清楚
- `player1Score`, `player2Score` ✓ 清楚

✅ **函式太長嗎？**
- `constructor`: 4 行 ✓
- `wonPoint()`: 5 行 ✓
- `getScoreName()`: 6 行 ✓
- `getScore()`: 13 行 ✓（仍然合理）

✅ **有不必要的複雜度嗎？**
- 有嵌套的 if（if 裡面有 if）
- **但是**：這個嵌套是必要且清楚的
- 清楚區分「平手」和「特殊規則 Deuce」
- 有清楚的註解標記

✅ **設計是否清晰？**
- ✅ 責任分離清楚：
  - `getScoreName()`: 分數轉換
  - `getScore()`: 組合邏輯 + 特殊規則處理
  - `wonPoint()`: 記錄得分

**嵌套 if 的考量**：
```javascript
if (this.player1Score === this.player2Score) {
  // 【特殊規則】：雙方都 >= 3 分且平手時，顯示 "Deuce"
  if (this.player1Score >= 3) {
    return 'Deuce';
  }
  return `${this.getScoreName(this.player1Score)}-All`;
}
```

**為什麼不重構？**
1. 邏輯清晰：先檢查平手，再檢查是否 Deuce
2. 註解清楚：標記了特殊規則
3. 可讀性高：一眼就能看出邏輯結構
4. 替代方案（如 guard clauses）不會更清楚

**重構決定**：
- **不需要重構**
- 程式碼已經很清晰
- 加入 Deuce 邏輯沒有引入程式碼異味
- 設計保持簡單、清楚
- 嵌套 if 是合理的特殊情況處理

**為什麼不需要重構？**
1. 新加的 Deuce 邏輯清楚且必要
2. 沒有引入重複
3. 沒有破壞現有的清晰度
4. 函式長度仍然合理（13 行）
5. 每個部分都有清楚的註解和意圖

**測試狀態**：✅ 持續通過

```
PASS __tests__/tennis.test.js
  Tennis Game
    ✓ 比賽開始時的分數應該是 Love-All (1 ms)
    ✓ 球員 1 得一分後，分數應該是 Fifteen-Love
    ✓ 球員 2 得一分後，分數應該是 Love-Fifteen
    ✓ 球員 1 得兩分後，分數應該是 Thirty-Love
    ✓ 球員 1 得三分後，分數應該是 Forty-Love
    ✓ 雙方各得三分後，分數應該是 Deuce

Test Suites: 1 passed, 1 total
Tests:       6 passed, 6 total
```

**設計演進總結**：
```
第 1-2 輪：建立基本結構和計分追蹤
第 3 輪：重構（提取 getScoreName()）← 關鍵投資
第 4-5 輪：擴展基本分數（只需加一行）← 收穫回報
第 6 輪：加入特殊規則（Deuce）← 設計自然演進
```

設計從簡單開始，隨著測試自然演進，沒有過度設計！

**下一步**：執行 `/tdd-reflect` 反思這一輪，決定下一個測試

### 第 6 輪完成 - 2025-10-16 00:10

#### 💭 回顧與學習

**這一輪做了什麼**
- 🔴 Red：寫了第六個測試「雙方各得三分 → Deuce」
- 🟢 Green：在平手邏輯中加入 Deuce 特殊判斷
- 🔵 Refactor：不需要重構，嵌套 if 是合理且清楚的

**學到了什麼**
- ✅ **設計自然演進**：從簡單的基本分數到特殊規則，設計從測試中浮現
- ✅ **第一次修改核心邏輯**：不是擴展（加一行），而是修改現有邏輯（加入特殊情況）
- ✅ **嵌套 if 可以是好設計**：當它清楚表達邏輯結構時
- ✅ **`>= 3` 的通用化**：自動處理所有 Deuce 情況（3-3, 4-4, 5-5...）
- ✅ **Kent Beck 的智慧驗證**："讓測試驅動設計，不要預先設計"

**設計如何演進**

**之前**：
```javascript
// 簡單的平手邏輯
if (this.player1Score === this.player2Score) {
  return `${this.getScoreName(this.player1Score)}-All`;
}
```

**現在**：
```javascript
// 加入特殊規則判斷
if (this.player1Score === this.player2Score) {
  // 【特殊規則】：Deuce
  if (this.player1Score >= 3) {
    return 'Deuce';
  }
  return `${this.getScoreName(this.player1Score)}-All`;
}
```

**關鍵轉折點**：
- 從「基本分數」進入「特殊規則」領域
- 設計開始處理網球的獨特邏輯
- 但仍然保持簡單和清晰

**目前的進度感覺**
- 🎉 非常順利！成功處理了第一個特殊規則
- 😊 設計自然演進，沒有過度設計
- 💡 理解了何時嵌套 if 是合理的
- 🚀 準備好處理更多特殊規則（Advantage, Win）

#### 🎯 完整的 TDD 旅程回顧（第 1-6 輪）

**階段 1：建立基礎（第 1-2 輪）**
- Round 1: Fake It - "Love-All"
- Round 2: Fake It - wonPoint() 和計分追蹤

**階段 2：重構投資（第 3 輪）**
- Round 3: Fake It + **重構** ✨
- 達成 Rule of Three
- 提取 getScoreName()
- **這是關鍵的投資！**

**階段 3：收穫回報（第 4-5 輪）**
- Round 4: Obvious Implementation - Thirty（ROI 5x）
- Round 5: Obvious Implementation - Forty（ROI 7x）
- 只需加一行，自動支援所有組合

**階段 4：設計演進（第 6 輪）**
- Round 6: Obvious Implementation - **Deuce** 🎯
- 第一次修改核心邏輯
- 加入特殊規則處理
- 設計從簡單自然演進到複雜

**設計演進圖**：
```
簡單 ──────────────────────────→ 複雜
  │                              │
  ├─ Round 1-2: 基本結構         │
  ├─ Round 3: 重構（投資）       │
  ├─ Round 4-5: 擴展（回報）     │
  └─ Round 6: 演進（特殊規則）   ← 現在
```

完美展示了 Kent Beck TDD 的精髓：漸進式設計！

#### 🎯 下一個測試的思考

**目前已完成**：
- ✅ 基本分數序列（Love, Fifteen, Thirty, Forty）
- ✅ Deuce（雙方 >= 3 分且平手）

**還需要實作的網球規則**：
- ⏳ Advantage（Deuce 後領先 1 分）
- ⏳ Win（領先 2 分以上）

讓我思考幾個選項：

##### 選項 1：測試 Advantage（Deuce 後球員 1 領先）

```javascript
test('Deuce 後球員 1 得分，應該是 Advantage player1', () => {
  const game = new TennisGame('player1', 'player2');
  // 雙方各得三分（Deuce）
  game.wonPoint('player1');
  game.wonPoint('player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  // 球員 1 再得一分
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Advantage player1');
});
```

**分析**：
- ✅ 自然的下一步（Deuce 之後的規則）
- ✅ 會逼出 Advantage 邏輯
- ✅ 保持小步前進
- ✅ 這是網球計分的核心規則

##### 選項 2：測試簡單贏局（4-0）

```javascript
test('球員 1 得四分，應該贏得比賽', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player1');
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Win for player1');
});
```

**分析**：
- ✅ 測試簡單的贏局情況
- ⚠️ 跳過了 Advantage（可能步伐太大）
- ⚠️ 但也可能是合理的（4-0 是最簡單的贏法）

##### 選項 3：測試 Deuce 後回到 Deuce（來回得分）

```javascript
test('Advantage 後失分，回到 Deuce', () => {
  const game = new TennisGame('player1', 'player2');
  // Deuce (3-3)
  // ... (省略得分過程)
  // 球員 1 得分 (4-3, Advantage player1)
  game.wonPoint('player1');
  // 球員 2 得分 (4-4, Deuce)
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Deuce');
});
```

**分析**：
- ✅ 測試 Advantage 到 Deuce 的轉換
- ⚠️ 步伐較大（需要先實作 Advantage）
- ⚠️ 可能應該先測試 Advantage 本身

#### 💡 決定：選項 1 - 測試 Advantage

**為什麼選這個？**
- **自然延續**：Deuce 完成後，接下來就是 Advantage
- **小步前進**：一次處理一個新規則
- **核心規則**：Advantage 是網球計分的關鍵
- **會逼出新邏輯**：需要處理「雙方 >= 3 分但不平手」的情況
- **保持 Kent Beck 的節奏**：穩定、漸進

**預期會發生什麼**
1. 測試會失敗：目前 4-3 會顯示什麼？可能是 "undefined-Forty" 或其他
2. 需要在「不平手」邏輯中加入特殊判斷
3. 當 `雙方 >= 3 && 不平手` 時 → "Advantage {領先球員}"
4. 這會挑戰不平手邏輯的設計

**設計挑戰預測**：
```javascript
// 目前的不平手邏輯
const player1ScoreName = this.getScoreName(this.player1Score);
const player2ScoreName = this.getScoreName(this.player2Score);
return `${player1ScoreName}-${player2ScoreName}`;
// 對 4-3 會回傳什麼？getScoreName(4) 回傳 undefined
```

**需要處理**：
- 當 `score1 >= 3 && score2 >= 3 && score1 !== score2`
- 領先的球員 → "Advantage {playerName}"

**Kent Beck 的提醒**：
> "保持小步前進，讓每個測試都教會你一些東西。"

#### 📝 下一步

執行 `/tdd-next-test` 寫第七個測試（Advantage）

**期待**：
- 這個測試會進一步挑戰設計
- 需要在不平手邏輯中加入特殊判斷
- 設計會繼續自然演進
- Advantage 之後就接近完整的網球計分系統了！

---

### 第 7 輪 - 2025-10-16 00:20

#### 🤔 想法

**實作第二個特殊規則 - Advantage！**

這個測試將挑戰「不平手」的邏輯，讓我們實作網球計分的核心機制之一。

**為什麼要寫這個測試？**
- 延續 Deuce 的邏輯，處理「雙方 >= 3 分但不平手」的情況
- 引入 Advantage 規則（領先 1 分）
- 完善網球特殊規則的處理

**從上一輪學到什麼？**
- 特殊規則需要在對應的邏輯區塊處理（Deuce 在平手區塊）
- 使用 `>= 3` 可以自動涵蓋所有高分情況
- 嵌套 if 可以是好設計
- 設計自然演進：從簡單到複雜

**信心程度**：中高
- 知道需要在「不平手」邏輯中加入判斷
- 預期需要判斷誰領先
- 這會是第一次在不平手邏輯中加入特殊處理

#### 🔴 Red - 寫測試

**測試名稱**：Deuce 後球員 1 得分，應該是 Advantage player1

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('Deuce 後球員 1 得分，應該是 Advantage player1', () => {
  // 【測試目的】：引入網球計分的第二個特殊規則 - Advantage
  // 【測試內容】：建立新比賽，達到 Deuce 後，讓球員 1 得分
  // 【預期行為】：應該回傳 "Advantage player1"
  // 【設計意圖】：這個測試會挑戰目前的不平手邏輯，逼出 Advantage 處理

  // Given - 準備測試資料
  const game = new TennisGame('player1', 'player2');

  // When - 執行測試
  // 雙方各得三分（達到 Deuce：3-3）
  game.wonPoint('player1');
  game.wonPoint('player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  game.wonPoint('player1');
  game.wonPoint('player2');
  // 球員 1 再得一分（4-3）
  game.wonPoint('player1');

  const score = game.getScore();

  // Then - 驗證結果
  expect(score).toBe('Advantage player1');
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
Expected: "Advantage player1"
Received: "undefined-Forty"
```

**分析失敗原因**：
1. 當前實作在不平手時直接使用 `getScoreName()` 組合分數
2. `getScoreName(4)` 回傳 `undefined`（只定義到 3）
3. 因此得到 "undefined-Forty"

**這個測試揭露什麼？**
- 目前的不平手邏輯無法處理 >= 3 分的特殊情況
- 需要在不平手邏輯中加入 Advantage 判斷
- 這與 Deuce 對稱：一個在平手邏輯，一個在不平手邏輯

**設計挑戰**：
```javascript
// 目前的不平手邏輯（第 74-76 行）
const player1ScoreName = this.getScoreName(this.player1Score);
const player2ScoreName = this.getScoreName(this.player2Score);
return `${player1ScoreName}-${player2ScoreName}`;
```

**需要做什麼？**
- 在不平手邏輯前加入特殊判斷
- 檢查：`雙方 >= 3 && 不平手` → "Advantage {領先球員}"
- 判斷誰領先：比較 player1Score 和 player2Score

**Kent Beck 的節奏**：
> "測試揭示了設計中的缺口。這很好！這就是 TDD 的力量。"

#### 📝 下一步

執行 `/tdd-pass` 讓測試通過（實作 Advantage 邏輯）

**策略選擇**：
- Obvious Implementation - 解決方案很清楚
- 在不平手邏輯中加入特殊判斷
- 判斷領先者並回傳 "Advantage {playerName}"

**預期修改**：
```javascript
// 不平手的情況
if (this.player1Score >= 3 && this.player2Score >= 3) {
  // Advantage 情況
  const leadingPlayer = this.player1Score > this.player2Score
    ? this.player1Name
    : this.player2Name;
  return `Advantage ${leadingPlayer}`;
}

// 一般不平手
const player1ScoreName = this.getScoreName(this.player1Score);
const player2ScoreName = this.getScoreName(this.player2Score);
return `${player1ScoreName}-${player2ScoreName}`;
```

#### 🟢 Green - 讓測試通過

**策略選擇**：Obvious Implementation

**為什麼選 Obvious？**
- 解決方案很明確：在不平手邏輯前加入特殊判斷
- 知道需要檢查雙方 >= 3 分
- 知道需要判斷誰領先

**實作內容**：

**檔案**：`src/TennisGame.js`

**修改位置**：`getScore()` 方法的不平手邏輯區塊（第 73-80 行）

**加入的程式碼**：
```javascript
// 不平手的情況
// 【特殊規則】：雙方都 >= 3 分且不平手時，顯示 "Advantage"
if (this.player1Score >= 3 && this.player2Score >= 3) {
  const leadingPlayer = this.player1Score > this.player2Score
    ? this.player1Name
    : this.player2Name;
  return `Advantage ${leadingPlayer}`;
}

// 一般不平手
const player1ScoreName = this.getScoreName(this.player1Score);
const player2ScoreName = this.getScoreName(this.player2Score);
return `${player1ScoreName}-${player2ScoreName}`;
```

**實作說明**：
1. 在不平手邏輯開頭加入特殊判斷
2. 檢查條件：`雙方 >= 3 分 && 不平手`（已知不平手，因為在 else 區塊）
3. 判斷領先者：比較兩個分數，用三元運算子選擇球員名稱
4. 回傳：`"Advantage {領先球員名稱}"`
5. 原本的一般不平手邏輯保持不變

**設計對稱性**：
```
平手邏輯           vs        不平手邏輯
    ↓                            ↓
score1 >= 3     →  Deuce    |  Advantage  ←  score1 >= 3 && score2 >= 3
score1 < 3      →  X-All    |  X-Y        ←  一般分數
```

**測試結果**：✅ 所有 7 個測試通過！

```
✓ 比賽開始時的分數應該是 Love-All
✓ 球員 1 得一分後，分數應該是 Fifteen-Love
✓ 球員 2 得一分後，分數應該是 Love-Fifteen
✓ 球員 1 得兩分後，分數應該是 Thirty-Love
✓ 球員 1 得三分後，分數應該是 Forty-Love
✓ 雙方各得三分後，分數應該是 Deuce
✓ Deuce 後球員 1 得分，應該是 Advantage player1  ← 新增！
```

#### 🤔 反思

**這個實作的特點**：
1. **對稱設計**：Deuce 在平手邏輯，Advantage 在不平手邏輯
2. **使用 >= 3**：自動涵蓋所有高分情況（4-5, 6-7 等）
3. **動態判斷**：自動判斷領先者，不需要兩個測試
4. **清晰註解**：明確標示特殊規則

**設計演進觀察**：
```
Round 1-5: 基本分數邏輯
    ↓
Round 6: 加入平手特殊規則（Deuce）
    ↓
Round 7: 加入不平手特殊規則（Advantage）
    ↓
設計完整性提升！
```

**自動支持的情況**：
- 4-3 → "Advantage player1" ✅
- 3-4 → "Advantage player2" ✅（自動支持！）
- 5-4 → "Advantage player1" ✅（自動支持！）
- 99-98 → "Advantage player1" ✅（自動支持！）

**需要重構嗎？**
- 程式碼結構清晰
- 沒有明顯重複
- 邏輯分層合理
- 應該不需要重構

**但要檢查**：
- 是否有隱藏的重複？
- 是否有可以提取的概念？
- 條件判斷是否可以更清楚？

#### 📝 下一步

執行 `/tdd-clean` 檢查是否需要重構

**關注點**：
- 兩個 `>= 3` 判斷是否有重複？
- 領先者判斷邏輯是否可以提取？
- 整體結構是否清晰？

#### 🔵 Refactor - 重構檢查

**檢查項目**：

##### 1. 檢查重複：`>= 3` 條件

**觀察**：
```javascript
// 平手邏輯（第 67 行）
if (this.player1Score >= 3) {
  return 'Deuce';
}

// 不平手邏輯（第 75 行）
if (this.player1Score >= 3 && this.player2Score >= 3) {
  // Advantage 邏輯
}
```

**分析**：
- 第一個：只檢查 player1Score（因為已知平手，所以只需檢查一個）
- 第二個：檢查兩個都 >= 3（因為可能不平衡，如 4-0）
- **結論**：這不是重複！它們服務於不同的目的

**為什麼不提取？**
- 提取會降低可讀性
- 兩個條件的語義不同：
  - 一個是「平手且高分」
  - 一個是「都高分但不平手」
- 保持原樣更清楚

##### 2. 檢查抽取機會：領先者判斷

**觀察**：
```javascript
const leadingPlayer = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;
```

**分析**：
- 這段邏輯只出現一次
- 非常簡單明瞭
- 在使用處就地寫出更清楚

**為什麼不提取？**
```javascript
// ❌ 提取後反而複雜
getLeadingPlayer() {
  return this.player1Score > this.player2Score
    ? this.player1Name
    : this.player2Name;
}

// 使用
return `Advantage ${this.getLeadingPlayer()}`;

// ✅ 原地寫出更簡單
const leadingPlayer = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;
return `Advantage ${leadingPlayer}`;
```

**結論**：不提取，保持簡單

##### 3. 檢查整體結構

**目前結構**：
```javascript
getScore() {
  // 平手邏輯
  if (tie) {
    if (高分) return 'Deuce';
    return 'X-All';
  }

  // 不平手邏輯
  if (都高分) return 'Advantage';
  return 'X-Y';
}
```

**分析**：
- ✅ 結構清晰：平手 vs 不平手
- ✅ 嵌套合理：特殊規則在前，一般規則在後
- ✅ 早回傳模式：減少 else 嵌套
- ✅ 對稱設計：Deuce 對應 Advantage

**結論**：結構良好，不需調整

##### 4. 檢查命名

**命名檢查**：
- `player1Score`, `player2Score` ✅ 清楚
- `getScoreName()` ✅ 恰當
- `getScore()` ✅ 準確
- `wonPoint()` ✅ 符合網球術語
- `leadingPlayer` ✅ 描述性強

**結論**：命名良好

##### 5. 檢查註解

**註解檢查**：
- 【特殊規則】標記清楚 ✅
- 平手/不平手/一般 標記清楚 ✅
- 註解解釋「為什麼」而非「什麼」✅

**結論**：註解恰當

#### 🎯 重構決定：不需要重構

**理由**：
1. **沒有真正的重複**：看似重複的 `>= 3` 服務於不同目的
2. **結構清晰**：平手/不平手邏輯分離良好
3. **簡單勝過複雜**：領先者判斷保持內聯更清楚
4. **對稱設計**：Deuce 和 Advantage 結構對稱
5. **命名恰當**：所有名稱都清楚表達意圖

**Kent Beck 的智慧**：
> "當你找不到明顯的改善時，就不要強行重構。"
> "簡單的程式碼就是好程式碼。"

#### 測試狀態

```bash
npm test
```

✅ 所有 7 個測試持續通過

#### 💭 反思

**設計觀察**：
- 這一輪沒有重構，但這是好事
- Round 3 的重構投資持續產生價值
- 新增的 Advantage 邏輯自然融入現有結構
- 設計保持簡單和清晰

**學到什麼？**
1. **不是所有綠燈後都需要重構**
2. **好的設計會自然容納新功能**
3. **看似相似的程式碼不一定是重複**
4. **結構對稱性是設計品質的指標**

**設計健康度**：⭐⭐⭐⭐⭐
- 結構清晰
- 無重複
- 易擴展
- 易理解

#### 📝 下一步

執行 `/tdd-reflect` 反思這一輪 TDD，決定下一個測試

**可能的下一步**：
- Advantage player2（三角測量）
- Advantage 後再得分 → Win
- Advantage 後失分 → 回到 Deuce
- 直接 4-0 獲勝

### 第 7 輪完成 - 2025-10-16 00:30

#### 💭 回顧與學習

**這一輪做了什麼**
- 實作了第二個特殊規則：Advantage
- 測試 Deuce (3-3) 後，球員 1 再得分 (4-3) → "Advantage player1"
- 在不平手邏輯中加入特殊判斷：`雙方 >= 3 分 && 不平手`
- 動態判斷領先者並回傳對應的 Advantage 訊息

**學到了什麼**
1. **設計對稱性的力量**
   - Deuce 在平手邏輯，Advantage 在不平手邏輯
   - 對稱設計讓程式碼更容易理解和擴展
   - 每個特殊規則都找到了自然的位置

2. **不需要額外測試的自動支持**
   - 只測試 player1 的 Advantage
   - 但實作自動支持 player2 的 Advantage（三角測量不是必須的）
   - 使用 `>= 3` 自動涵蓋所有高分情況（4-5, 6-7, 99-98 等）

3. **不是所有綠燈後都需要重構**
   - 檢查了可能的重複（`>= 3` 條件）
   - 發現它們服務於不同目的，不是真正的重複
   - 學會區分「看起來相似」vs「真正重複」

4. **好設計自然容納新功能**
   - Round 3 的重構投資持續產生價值
   - 新的 Advantage 邏輯自然融入現有結構
   - 沒有破壞原有的清晰度

**設計如何演進**

```
Round 1-2: 基本結構
    └─ 建立 player scores 追蹤機制

Round 3: 第一次重構（Rule of Three）
    └─ 提取 getScoreName() 輔助函式

Round 4-5: 重構回報期
    └─ 每輪只需加一行就能支持新分數

Round 6: 引入第一個特殊規則（平手邏輯）
    └─ Deuce: 雙方 >= 3 分且平手

Round 7: 引入第二個特殊規則（不平手邏輯）← 現在
    └─ Advantage: 雙方 >= 3 分且不平手
```

**對稱設計圖**：
```
          getScore()
              |
    ┌─────────┴─────────┐
    |                   |
  平手邏輯           不平手邏輯
    |                   |
  >= 3? ──Yes→ Deuce  >= 3 && >= 3? ──Yes→ Advantage
    |                   |
   No                  No
    |                   |
  X-All               X-Y
```

**目前的進度感覺**
- 🎯 **非常順利**！設計清晰，節奏穩定
- 💪 **信心提升**：了解如何處理特殊規則
- 🚀 **動能良好**：每一輪都有明確的進展
- 🎨 **設計健康**：結構對稱，無重複，易擴展

#### 🎯 下一步思考

**目前完成度分析**：

✅ **已實作**：
- Love, Fifteen, Thirty, Forty（基本分數）
- X-All（平手的一般情況）
- Deuce（平手的特殊規則）
- Advantage（不平手的特殊規則，自動支持雙向）

❓ **還缺少**：
- Win 規則（獲勝條件）

**網球計分完整規則回顧**：
1. 基本分數：0→Love, 1→Fifteen, 2→Thirty, 3→Forty ✅
2. 平手命名：15-15 = "Fifteen-All" ✅
3. Deuce：40-40 (3-3) = "Deuce" ✅
4. Advantage：Deuce 後領先 1 分 = "Advantage" ✅
5. **Win：Advantage 後再得分，或領先 2 分以上** ❌

**下一步選項分析**：

##### 選項 1：Advantage 後再得分 → Win

```javascript
test('Advantage 後再得分應該獲勝', () => {
  const game = new TennisGame('player1', 'player2');
  // 達到 Deuce (3-3)
  // ... 6 次 wonPoint
  // Advantage player1 (4-3)
  game.wonPoint('player1');
  // Win (5-3, 領先 2 分)
  game.wonPoint('player1');
  expect(game.getScore()).toBe('Win for player1');
});
```

**分析**：
- ✅ 自然延續：Advantage → Win
- ✅ 完成最後一個主要規則
- ✅ 實作獲勝判斷邏輯
- ⚠️ 步伐中等（需要處理 Win 判斷）

##### 選項 2：直接 4-0 獲勝

```javascript
test('直接得四分應該獲勝', () => {
  const game = new TennisGame('player1', 'player2');
  game.wonPoint('player1'); // 1-0
  game.wonPoint('player1'); // 2-0
  game.wonPoint('player1'); // 3-0
  game.wonPoint('player1'); // 4-0 → Win
  expect(game.getScore()).toBe('Win for player1');
});
```

**分析**：
- ✅ 測試最簡單的獲勝情況
- ✅ 不涉及 Deuce/Advantage 複雜度
- ✅ 更容易實作（只需檢查 score >= 4 && 領先 >= 2）
- ✅ **更小的步伐**

##### 選項 3：Advantage 後失分 → 回到 Deuce

```javascript
test('Advantage 後失分應該回到 Deuce', () => {
  const game = new TennisGame('player1', 'player2');
  // 達到 Deuce (3-3)
  // ... 6 次 wonPoint
  // Advantage player1 (4-3)
  game.wonPoint('player1');
  // 回到 Deuce (4-4)
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Deuce');
});
```

**分析**：
- ✅ 測試 Advantage ↔ Deuce 的轉換
- ✅ 驗證 Deuce 邏輯的穩健性
- ⚠️ 不添加新功能，只驗證現有邏輯
- 🤔 **可能不需要**：目前的實作應該已經自動支持（4-4 會自動回到 Deuce）

##### 選項 4：三角測量 Advantage player2

```javascript
test('Deuce 後球員 2 得分，應該是 Advantage player2', () => {
  const game = new TennisGame('player1', 'player2');
  // 達到 Deuce (3-3)
  // ... 6 次 wonPoint
  // Advantage player2 (3-4)
  game.wonPoint('player2');
  expect(game.getScore()).toBe('Advantage player2');
});
```

**分析**：
- ⚠️ 不需要：目前實作已自動支持 player2
- 🤔 **可能是多餘的**：三角測量在這裡不是必需的

#### 💡 決定：選項 2 - 直接 4-0 獲勝

**為什麼選這個？**
1. **最簡單的獲勝情況**：不涉及 Deuce/Advantage
2. **小步前進**：先處理簡單的 Win，再處理複雜的
3. **清楚的需求**：領先 >= 2 分且 >= 4 分
4. **保持節奏**：不要一次處理太多情況
5. **符合 Kent Beck 理念**：從簡單開始

**預期會發生什麼**：
1. 測試會失敗：目前 4-0 會顯示 "undefined-Love"
2. 需要在 `getScore()` 中加入 Win 判斷
3. 檢查條件：
   - `player1Score >= 4 && player1Score - player2Score >= 2` → "Win for player1"
   - `player2Score >= 4 && player2Score - player1Score >= 2` → "Win for player2"
4. 位置：在不平手邏輯的最開始（優先級最高）

**預期修改**：
```javascript
// 不平手的情況
// 【特殊規則】：獲勝條件（>= 4 分且領先 >= 2 分）
if (this.player1Score >= 4 || this.player2Score >= 4) {
  const diff = Math.abs(this.player1Score - this.player2Score);
  if (diff >= 2) {
    const winner = this.player1Score > this.player2Score
      ? this.player1Name
      : this.player2Name;
    return `Win for ${winner}`;
  }
}

// 【特殊規則】：Advantage（雙方都 >= 3 分且不平手）
if (this.player1Score >= 3 && this.player2Score >= 3) {
  // ... Advantage 邏輯
}

// 一般不平手
// ...
```

**為什麼不先測試 Advantage → Win？**
- Advantage → Win 涉及 Deuce → Advantage → Win 的完整流程
- 4-0 → Win 更簡單，更基礎
- 先建立 Win 判斷基礎，再處理 Advantage → Win

**設計演進圖**：
```
現在：Love → Fifteen → Thirty → Forty
      |
      ├─ 平手 → Deuce → Advantage
      |
      └─ 不平手 → Advantage

下一步：加入 Win
      |
      ├─ 直接獲勝（4-0, 4-1, 4-2）
      └─ Advantage 後獲勝（未來）
```

#### 📝 下一步

執行 `/tdd-next-test` 寫第八個測試（4-0 獲勝）

**測試重點**：
- 球員 1 直接得四分
- 預期結果：`"Win for player1"`
- 挑戰：實作獲勝判斷邏輯

**Kent Beck 的鼓勵**：
> "你已經走了很遠，繼續保持這個節奏！"
> "每個測試都讓你離完整的網球計分系統更近一步。"

---

### 第 8 輪 - 2025-10-16 00:40

#### 🤔 想法

**實作最後一個主要規則 - Win（獲勝）！**

這是網球計分系統的最終目標，但我們要從最簡單的情況開始。

**為什麼要寫這個測試？**
- 完成網球計分的最後一個核心規則
- 測試最簡單的獲勝情況：直接得四分（4-0）
- 不涉及 Deuce/Advantage 的複雜度
- 建立 Win 判斷的基礎邏輯

**從上一輪學到什麼？**
- 特殊規則要在正確的位置處理
- Win 判斷應該優先於 Advantage（4-0 不應顯示為 Advantage）
- 使用動態判斷來支持雙向（自動支持 player1 和 player2）
- 保持小步前進的節奏

**為什麼選擇 4-0 而不是 Advantage → Win？**
1. **簡單優先**：4-0 是最簡單的獲勝情況
2. **建立基礎**：先實作基本的 Win 判斷邏輯
3. **避免複雜**：不需要先經過 Deuce 和 Advantage
4. **小步前進**：符合 Kent Beck 的漸進原則
5. **清楚需求**：`>= 4 分 && 領先 >= 2 分`

**獲勝規則分析**：
```
獲勝條件：
1. 至少 4 分（>= 4）
2. 領先至少 2 分（差距 >= 2）

例子：
4-0 ✅ Win  (領先 4 分)
4-1 ✅ Win  (領先 3 分)
4-2 ✅ Win  (領先 2 分)
4-3 ❌ Advantage (領先 1 分，不夠)
5-3 ✅ Win  (領先 2 分)
```

**信心程度**：高
- 獲勝條件很清楚
- 知道需要在不平手邏輯最前面加入判斷
- 預期會用 Obvious Implementation

**預期設計變化**：
```javascript
// 不平手的情況
// 【優先級最高】：Win 判斷
if (有人 >= 4 分 && 領先 >= 2 分) {
  return "Win for {winner}";
}

// 【特殊規則】：Advantage
if (雙方 >= 3 分) {
  return "Advantage {leader}";
}

// 一般不平手
return "X-Y";
```

#### 🔴 Red - 寫測試

**測試名稱**：球員 1 直接得四分應該獲勝

**測試檔案**：`__tests__/tennis.test.js`

**測試內容**：
```javascript
test('球員 1 直接得四分應該獲勝', () => {
  // 【測試目的】：引入網球計分的最後核心規則 - Win（獲勝）
  // 【測試內容】：建立新比賽，讓球員 1 直接得四分（最簡單的獲勝情況）
  // 【預期行為】：應該回傳 "Win for player1"
  // 【設計意圖】：這個測試會建立 Win 判斷邏輯基礎（>= 4 分且領先 >= 2 分）

  // Given - 準備測試資料
  const game = new TennisGame('player1', 'player2');

  // When - 執行測試
  // 球員 1 連續得四分（4-0）
  game.wonPoint('player1'); // 1-0: Fifteen-Love
  game.wonPoint('player1'); // 2-0: Thirty-Love
  game.wonPoint('player1'); // 3-0: Forty-Love
  game.wonPoint('player1'); // 4-0: Win!

  const score = game.getScore();

  // Then - 驗證結果
  expect(score).toBe('Win for player1');
});
```

**執行結果**：❌ 失敗！

#### 失敗訊息

```
Expected: "Win for player1"
Received: "undefined-Love"
```

**分析失敗原因**：
1. 當前實作在不平手時使用 `getScoreName()` 組合分數
2. `getScoreName(4)` 回傳 `undefined`（只定義到 3）
3. 因此得到 "undefined-Love"
4. 沒有 Win 判斷邏輯

**這個測試揭露什麼？**
- 目前完全沒有 Win 判斷邏輯
- 需要在不平手邏輯最前面加入 Win 判斷
- Win 判斷應該優先於 Advantage（4-0 不應該進入 Advantage 邏輯）
- 條件：`有人 >= 4 分 && 領先 >= 2 分`

**設計挑戰**：
```javascript
// 目前的不平手邏輯
// 【特殊規則】：Advantage（雙方都 >= 3 分且不平手）
if (this.player1Score >= 3 && this.player2Score >= 3) {
  const leadingPlayer = ...;
  return `Advantage ${leadingPlayer}`;
}

// 一般不平手
const player1ScoreName = this.getScoreName(this.player1Score);
const player2ScoreName = this.getScoreName(this.player2Score);
return `${player1ScoreName}-${player2ScoreName}`;
```

**需要做什麼？**
- 在不平手邏輯最開始加入 Win 判斷（優先級最高）
- 檢查：`有人 >= 4 分 && 領先 >= 2 分`
- 判斷獲勝者：比較兩個分數
- 回傳：`"Win for {獲勝者名稱}"`

**優先級順序**：
```
不平手邏輯：
1. Win 判斷（最高優先級）← 要加入
2. Advantage 判斷
3. 一般分數顯示
```

**Kent Beck 的節奏**：
> "這是最後一個核心規則！堅持住，我們快完成了！"

#### 📝 下一步

執行 `/tdd-pass` 實作 Win 判斷邏輯

**策略選擇**：
- Obvious Implementation - 解決方案很清楚
- 在不平手邏輯最前面加入 Win 判斷
- 使用動態判斷支持雙向

**預期修改**：
```javascript
// 不平手的情況
// 【特殊規則】：Win 判斷（最高優先級）
if (this.player1Score >= 4 || this.player2Score >= 4) {
  const diff = Math.abs(this.player1Score - this.player2Score);
  if (diff >= 2) {
    const winner = this.player1Score > this.player2Score
      ? this.player1Name
      : this.player2Name;
    return `Win for ${winner}`;
  }
}

// 【特殊規則】：Advantage
if (this.player1Score >= 3 && this.player2Score >= 3) {
  // ... Advantage 邏輯
}

// 一般不平手
// ...
```

#### 🟢 Green - 讓測試通過

**策略選擇**：Obvious Implementation

**為什麼選 Obvious？**
- 解決方案非常明確：檢查獲勝條件
- Win 邏輯清楚：`>= 4 分 && 領先 >= 2 分`
- 優先級很明顯：Win 應該在 Advantage 之前檢查
- 信心很高，直接實作

**實作內容**：

**檔案**：`src/TennisGame.js`

**修改位置**：`getScore()` 方法的不平手邏輯區塊（第 74-83 行）

**加入的程式碼**：
```javascript
// 不平手的情況
// 【特殊規則】：Win 判斷（最高優先級）
if (this.player1Score >= 4 || this.player2Score >= 4) {
  const diff = Math.abs(this.player1Score - this.player2Score);
  if (diff >= 2) {
    const winner = this.player1Score > this.player2Score
      ? this.player1Name
      : this.player2Name;
    return `Win for ${winner}`;
  }
}

// 【特殊規則】：Advantage（雙方都 >= 3 分且不平手）
if (this.player1Score >= 3 && this.player2Score >= 3) {
  // ... Advantage 邏輯
}

// 一般不平手
// ... 一般分數邏輯
```

**實作說明**：
1. **優先級最高**：在不平手邏輯最開始加入 Win 判斷
2. **檢查條件**：`有人 >= 4 分`（用 `||` 檢查）
3. **計算差距**：`Math.abs(player1Score - player2Score)`
4. **判斷獲勝**：如果差距 `>= 2`，判斷誰是獲勝者
5. **動態判斷**：用三元運算子選擇獲勝者名稱
6. **回傳格式**：`"Win for {獲勝者名稱}"`

**設計決策**：
- 使用 `||` 而非 `&&`：只要有一人 >= 4 分就進入判斷
- 嵌套 if：先檢查是否有人 >= 4，再檢查差距
- 使用 `Math.abs()`：簡化差距計算，不用分 player1 或 player2 領先
- 優先級順序：Win → Advantage → 一般分數

**完整優先級結構**：
```
getScore() {
  if (平手) {
    if (>= 3) return 'Deuce';
    return 'X-All';
  }

  // 不平手
  if (有人 >= 4 && 差距 >= 2) return 'Win';      ← 新增！最高優先級
  if (雙方 >= 3) return 'Advantage';
  return 'X-Y';
}
```

**測試結果**：✅ 所有 8 個測試通過！

```
✓ 比賽開始時的分數應該是 Love-All
✓ 球員 1 得一分後，分數應該是 Fifteen-Love
✓ 球員 2 得一分後，分數應該是 Love-Fifteen
✓ 球員 1 得兩分後，分數應該是 Thirty-Love
✓ 球員 1 得三分後，分數應該是 Forty-Love
✓ 雙方各得三分後，分數應該是 Deuce
✓ Deuce 後球員 1 得分，應該是 Advantage player1
✓ 球員 1 直接得四分應該獲勝  ← 新增！
```

#### 🤔 反思

**這個實作的特點**：
1. **最高優先級**：Win 判斷在所有不平手邏輯之前
2. **通用條件**：自動涵蓋所有獲勝情況
3. **動態判斷**：自動支持雙向（player1 和 player2）
4. **清晰邏輯**：嵌套 if 表達了兩個獨立條件

**自動支持的情況**：
- 4-0 → "Win for player1" ✅（測試案例）
- 0-4 → "Win for player2" ✅（自動支持！）
- 4-1 → "Win for player1" ✅（自動支持！）
- 4-2 → "Win for player1" ✅（自動支持！）
- 5-3 → "Win for player1" ✅（自動支持！）
- 10-8 → "Win for player1" ✅（自動支持！）
- 4-3 → "Advantage player1" ✅（不會誤判為 Win）
- 5-4 → "Advantage player1" ✅（差距只有 1）

**設計觀察**：
```
Win 判斷與 Advantage 判斷的關係：
- Win: 有人 >= 4 && 差距 >= 2
- Advantage: 雙方 >= 3 && 差距 = 1（隱含）

當 4-3 時：
1. Win 判斷：player1 >= 4 ✓, 差距 = 1 ✗ → 不是 Win
2. Advantage 判斷：雙方 >= 3 ✓ → 是 Advantage
完美！
```

**網球計分完整度**：
✅ 基本分數：Love, Fifteen, Thirty, Forty
✅ 平手顯示：X-All
✅ Deuce：雙方 >= 3 且平手
✅ Advantage：雙方 >= 3 且差距 1
✅ **Win：有人 >= 4 且差距 >= 2** ← 完成！

**核心規則全部實作完成！** 🎉

**需要重構嗎？**
- 程式碼結構清晰
- 優先級順序正確
- 沒有明顯重複
- 應該檢查是否有改善空間

#### 📝 下一步

執行 `/tdd-clean` 檢查是否需要重構

**關注點**：
- 兩個領先者判斷邏輯是否重複？（Win 和 Advantage）
- `>= 4` 和 `>= 3` 條件是否可以統一？
- 整體結構是否仍然清晰？
- 是否有可以提取的概念？

#### 🔵 Refactor - 重構

**檢查項目**：

##### 1. 檢查重複：領先者判斷邏輯

**觀察到的重複**：
```javascript
// Win 判斷中（第 78-80 行）
const winner = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;
return `Win for ${winner}`;

// Advantage 判斷中（第 87-89 行）
const leadingPlayer = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;
return `Advantage ${leadingPlayer}`;
```

**分析**：
- ✅ **這是真正的重複**！完全相同的邏輯出現兩次
- 目的相同：判斷哪個球員領先
- 只有變數名稱不同（`winner` vs `leadingPlayer`）
- 違反 DRY（Don't Repeat Yourself）原則

**為什麼要重構？**
- 如果需要修改領先者判斷邏輯，必須改兩個地方
- 容易產生不一致
- 增加維護成本
- 有明確的單一職責可以提取

##### 2. 重構執行：提取 `getLeadingPlayer()` 輔助函式

**重構步驟 1：建立輔助函式**

```javascript
/**
 * 【輔助函式】：判斷目前領先的球員
 * 【重構說明】：消除 Win 和 Advantage 判斷中的重複邏輯
 *
 * @returns {string} - 領先球員的名字
 */
getLeadingPlayer() {
  return this.player1Score > this.player2Score
    ? this.player1Name
    : this.player2Name;
}
```

**測試**：✅ 通過（新增方法不影響現有功能）

**重構步驟 2：更新 Win 判斷使用新方法**

```javascript
// 重構前
const winner = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;
return `Win for ${winner}`;

// 重構後
return `Win for ${this.getLeadingPlayer()}`;
```

**測試**：✅ 通過

**重構步驟 3：更新 Advantage 判斷使用新方法**

```javascript
// 重構前
const leadingPlayer = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;
return `Advantage ${leadingPlayer}`;

// 重構後
return `Advantage ${this.getLeadingPlayer()}`;
```

**測試**：✅ 通過

##### 3. 檢查其他重複：`>= 4` 和 `>= 3` 條件

**觀察**：
```javascript
// Win 判斷
if (this.player1Score >= 4 || this.player2Score >= 4)

// Advantage 判斷
if (this.player1Score >= 3 && this.player2Score >= 3)
```

**分析**：
- 這**不是重複**！條件的語義完全不同：
  - Win: 只要有一人 >= 4（`||`）
  - Advantage: 雙方都要 >= 3（`&&`）
- 數字不同：4 vs 3
- 邏輯不同：OR vs AND
- **結論**：保持原樣

##### 4. 檢查整體結構

**重構後的結構**：
```javascript
class TennisGame {
  // 輔助函式
  getScoreName(score)    // Round 3 提取
  getLeadingPlayer()     // Round 8 提取 ← 新增！

  // 主要邏輯
  getScore() {
    // 平手邏輯
    // 不平手邏輯（使用輔助函式）
  }
}
```

**分析**：
- ✅ 輔助函式各司其職
- ✅ 主邏輯更簡潔
- ✅ 單一職責原則
- ✅ 結構清晰

#### 🎯 重構決定：成功消除重複

**重構內容總結**：

1. **提取輔助函式**：`getLeadingPlayer()`
   - **重構前**：領先者判斷邏輯在兩個地方重複
   - **重構後**：提取為單一方法，兩處都使用
   - **原因**：消除重複，提高可維護性

**重構效果**：
- 消除了 6 行重複程式碼
- Win 和 Advantage 邏輯更簡潔
- 如果需要修改領先者判斷，只需改一個地方
- 方法名稱清楚表達意圖

**程式碼對比**：

**重構前**：
```javascript
// Win - 3 行
const winner = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;

// Advantage - 3 行
const leadingPlayer = this.player1Score > this.player2Score
  ? this.player1Name
  : this.player2Name;
```

**重構後**：
```javascript
// Win - 1 行
this.getLeadingPlayer()

// Advantage - 1 行
this.getLeadingPlayer()

// 輔助函式（共用）- 3 行
getLeadingPlayer() {
  return this.player1Score > this.player2Score
    ? this.player1Name
    : this.player2Name;
}
```

**Kent Beck 的智慧體現**：
> "重複是設計的敵人。"

這次重構完美體現了這個原則！

#### 測試狀態

```bash
npm test
```

✅ 所有 8 個測試持續通過

**測試保護**：
- 重構過程中測試一直保持綠燈
- 證明重構沒有改變行為
- 測試給了我們重構的勇氣

#### 💭 反思

**這次重構的意義**：
1. **真正的重複**：不是看起來相似，而是完全相同的邏輯
2. **測試保護**：重構時測試持續通過，確保行為不變
3. **小步前進**：每次提取後立即測試
4. **可讀性提升**：`getLeadingPlayer()` 比三元運算子更清楚

**設計演進觀察**：
```
Round 3: 提取 getScoreName() - 消除基本分數重複
    ↓
Round 8: 提取 getLeadingPlayer() - 消除領先者判斷重複
    ↓
設計越來越清晰！
```

**輔助函式的價值**：
- `getScoreName()`: 將分數轉換為術語
- `getLeadingPlayer()`: 判斷領先者
- 每個函式都有單一職責
- 主邏輯更容易理解

**最終結構健康度**：⭐⭐⭐⭐⭐
- 無重複 ✅
- 結構清晰 ✅
- 命名恰當 ✅
- 職責分明 ✅
- 易於擴展 ✅

#### 📝 下一步

執行 `/tdd-reflect` 反思這一輪 TDD，決定下一個測試

**當前狀態**：
- 核心規則全部實作完成 ✅
- 重構完成，無重複 ✅
- 所有測試通過 ✅

**可能的下一步**：
- 測試更多邊界情況（如 Advantage → Win）
- 測試對稱性（player2 的獲勝）
- 或者宣告核心功能完成

### 第 8 輪完成 - 2025-10-16 01:00

#### 💭 回顧與學習

**這一輪做了什麼**
- 實作了最後一個核心規則：Win（獲勝）
- 測試最簡單的獲勝情況：4-0 直接獲勝
- 在不平手邏輯中加入 Win 判斷（最高優先級）
- **重構**：發現並消除了領先者判斷的重複邏輯
- 提取 `getLeadingPlayer()` 輔助函式

**學到了什麼**
1. **優先級的重要性**
   - Win 判斷必須在 Advantage 之前
   - 否則 4-0 會錯誤顯示為 Advantage
   - 正確的順序：Win → Advantage → 一般分數

2. **重構的時機**
   - Green 階段實作完成後立即檢查重複
   - 這次發現了真正的重複（領先者判斷邏輯）
   - 不是 Round 7 檢查的那種「看似相似但不同」

3. **重複的辨識**
   - 真正的重複：完全相同的邏輯和目的
   - Round 7: `>= 3` 條件不是重複（語義不同）
   - Round 8: 領先者判斷是重複（完全相同）

4. **設計的最終狀態**
   - 兩個輔助函式：`getScoreName()` 和 `getLeadingPlayer()`
   - 主邏輯清晰：平手 vs 不平手，優先級明確
   - 無重複，易維護，易擴展

**設計如何演進**

**完整演進歷程**：
```
Round 1-2: 建立基礎
    └─ 基本結構和得分追蹤

Round 3: 第一次重構（Rule of Three）
    └─ 提取 getScoreName() - ROI 起點

Round 4-5: 重構回報期
    └─ 每輪只需 1 行 - ROI 5x 和 7x

Round 6: 第一個特殊規則（平手）
    └─ Deuce: 雙方 >= 3 且平手

Round 7: 第二個特殊規則（不平手）
    └─ Advantage: 雙方 >= 3 且不平手
    └─ 無需重構（看似相似但不是重複）

Round 8: 最後的核心規則（獲勝）
    └─ Win: 有人 >= 4 且領先 >= 2
    └─ 第二次重構：提取 getLeadingPlayer()
```

**最終架構**：
```
TennisGame
├─ 狀態
│  ├─ player1Name, player2Name
│  └─ player1Score, player2Score
│
├─ 輔助函式
│  ├─ getScoreName(score)      [Round 3]
│  └─ getLeadingPlayer()        [Round 8]
│
└─ 主邏輯
   └─ getScore()
      ├─ 平手邏輯
      │  ├─ >= 3 → Deuce
      │  └─ < 3 → X-All
      │
      └─ 不平手邏輯
         ├─ Win (有人 >= 4 && 差距 >= 2)     [優先級 1]
         ├─ Advantage (雙方 >= 3)            [優先級 2]
         └─ 一般分數 (X-Y)                   [優先級 3]
```

**目前的進度感覺**
- 🎉 **非常滿意**！核心功能完全實作完成
- 💪 **充滿成就感**：從 0 到完整的網球計分系統
- 🎨 **設計優雅**：結構清晰，無重複，易維護
- 📚 **學習豐富**：深刻體驗 Kent Beck 的 TDD 理念

#### 🎯 功能完整度評估

**已實作的核心規則**：
✅ Love, Fifteen, Thirty, Forty（基本分數）
✅ X-All（平手的一般情況）
✅ Deuce（雙方 >= 3 且平手）
✅ Advantage（雙方 >= 3 且不平手）
✅ Win（有人 >= 4 且領先 >= 2）

**自動支持的情況**：
✅ 所有基本分數組合（0-0 到 3-3）
✅ 所有 Deuce 情況（3-3, 4-4, 5-5, ...）
✅ 所有 Advantage 情況（4-3, 3-4, 5-4, ...）
✅ 所有 Win 情況（4-0, 4-1, 4-2, 5-3, 6-4, ...）
✅ 雙向對稱（player1 和 player2）

**網球計分系統核心功能：100% 完成！** 🎉

#### 🤔 需要更多測試嗎？

**可能的額外測試**：

##### 選項 1：Advantage → Win（5-3 獲勝）
```javascript
test('Advantage 後再得分應該獲勝', () => {
  // Deuce (3-3) → Advantage (4-3) → Win (5-3)
  expect(game.getScore()).toBe('Win for player1');
});
```
**分析**：
- ✅ 測試更複雜的獲勝路徑
- ❌ 但目前實作已自動支持（5-3 符合 Win 條件）
- 🤔 **不是必須的**：驗證而非驅動新功能

##### 選項 2：Player2 獲勝（對稱性）
```javascript
test('球員 2 直接得四分應該獲勝', () => {
  // 0-4 → Win for player2
  expect(game.getScore()).toBe('Win for player2');
});
```
**分析**：
- ✅ 驗證對稱性
- ❌ 但動態判斷已確保對稱性
- 🤔 **不是必須的**：三角測量在這裡不是必需的

##### 選項 3：Advantage 來回（4-4 回到 Deuce）
```javascript
test('Advantage 後失分應該回到 Deuce', () => {
  // Deuce (3-3) → Advantage (4-3) → Deuce (4-4)
  expect(game.getScore()).toBe('Deuce');
});
```
**分析**：
- ✅ 測試 Advantage ↔ Deuce 轉換
- ❌ 但 4-4 會自動觸發 Deuce 邏輯
- 🤔 **不是必須的**：驗證現有邏輯的穩健性

#### 💡 決定：核心功能已完成，可以結束

**為什麼可以停止？**

1. **所有核心規則都已實作** ✅
   - 基本分數、平手、Deuce、Advantage、Win 全部完成
   - 沒有明顯缺失的功能

2. **實作具備通用性** ✅
   - 動態判斷自動支持雙向
   - 不需要為對稱性寫額外測試
   - `>= 3` 和 `>= 4` 自動涵蓋所有高分情況

3. **額外測試只是驗證，不驅動新功能** ✅
   - 可能的測試都是驗證性質
   - 不會逼出新的實作
   - 投資報酬率低

4. **設計已達到穩定狀態** ✅
   - 結構清晰，無重複
   - 輔助函式各司其職
   - 易於理解和維護

5. **Kent Beck 的停止信號** ✅
   - "目前的需求滿足了" ✓
   - "設計達到一個穩定點" ✓
   - "沒有明顯的下一步" ✓

**Kent Beck 的智慧**：
> "知道何時停止和知道何時開始一樣重要。"
> "當測試變成驗證而非驅動時，就是停止的時候了。"

#### 🎉 TDD 會話結束

**達成的成果**：
- ✅ **功能完整**：實作了完整的網球計分系統核心規則
- ✅ **測試覆蓋**：8 個測試，全部通過，覆蓋所有核心場景
- ✅ **程式碼品質**：無重複，結構清晰，易維護
- ✅ **設計演進**：經歷 2 次重構，設計越來越好
- ✅ **學習目標**：深刻體驗 Kent Beck 的 TDD 方法論

**目前的狀態**：
- **測試數量**：8 個
- **測試通過率**：100% (8/8)
- **程式碼品質**：⭐⭐⭐⭐⭐ (5/5)
- **功能完整度**：100%（核心規則）
- **重構次數**：2 次（Round 3 和 Round 8）

**統計數據**：
- **總輪次**：8 輪完整的 Red-Green-Refactor-Reflect 循環
- **代碼行數**：~100 行（簡潔！）
- **輔助函式**：2 個（`getScoreName`, `getLeadingPlayer`）
- **重構投資回報**：Round 3 的 ROI 達到 5-7x

**設計亮點**：
1. **清晰的優先級結構**：Win → Advantage → 一般分數
2. **對稱的平手/不平手邏輯**：Deuce ↔ Advantage
3. **通用的條件判斷**：`>= 3`, `>= 4` 自動涵蓋所有情況
4. **輔助函式的價值**：消除重複，提升可讀性
5. **動態判斷的威力**：無需為對稱性寫重複邏輯

**TDD 學習收穫**：
1. **Red-Green-Refactor 節奏**：快速循環，頻繁綠燈
2. **Rule of Three**：等待三次重複再抽象
3. **Obvious Implementation**：信心高時直接實作
4. **重構的勇氣**：測試保護讓重構安全
5. **設計的湧現**：從簡單開始，讓設計自然演進
6. **何時停止**：功能完整且穩定時

**未來可能的方向**（如果需要擴展）：
- 測試更多邊界情況（僅為增加信心，非必需）
- 加入比賽結束後的狀態管理
- 實作局（Set）和盤（Match）的計分
- 加入錯誤處理（無效的球員名稱等）
- 性能優化（如果需要）

**但對核心功能而言，當前實作已完全足夠！** ✨

#### 📝 最後的話

這次 TDD 實踐完美展現了 Kent Beck 的理念：

> "TDD 不是關於測試，而是關於設計和信心。"

我們從最簡單的 "Love-All" 開始，一步一步，通過 8 輪 TDD 循環，實作出一個完整、優雅、可維護的網球計分系統。

**關鍵時刻回顧**：
- Round 1-2: 建立信心和節奏
- Round 3: 第一次重構，投資未來
- Round 4-5: 收穫重構紅利
- Round 6-7: 引入特殊規則
- Round 8: 完成最後規則，第二次重構

每一輪都教會了我們一些東西。設計確實是從經驗中浮現的。

**Kent Beck 說得對**：
> "信任這個過程，設計會自然演進。"

我們做到了！🎉

---

## 💭 心理 To-Do List（隨時會變）

### 已完成 ✅
- [x] 比賽開始時的分數 → Love-All ✅
- [x] 球員 1 得一分 → Fifteen-Love ✅
- [x] 球員 2 得一分 → Love-Fifteen ✅（三角測量）
- [x] **第一次重構**：提取 getScoreName() 輔助函式 ✨
- [x] 球員 1 得兩分 → Thirty-Love ✅（重構投資回報！ROI 5x）
- [x] 球員 1 得三分 → Forty-Love ✅（持續回報！ROI 7x）
- [x] **基本分數序列完成**：Love, Fifteen, Thirty, Forty ✨
- [x] 雙方各得三分 → Deuce ✅（第一個特殊規則！）
- [x] Deuce 後球員 1 得分 → Advantage player1 ✅（第二個特殊規則！）
- [x] **球員 1 直接得四分（4-0）→ Win for player1** ✅（最後的核心規則！）
- [x] **第二次重構**：提取 getLeadingPlayer() 輔助函式 ✨

### 核心功能：100% 完成！🎉

**已實作的所有規則**：
- ✅ 基本分數（Love, Fifteen, Thirty, Forty）
- ✅ 平手顯示（X-All）
- ✅ Deuce（雙方 >= 3 且平手）
- ✅ Advantage（雙方 >= 3 且不平手）
- ✅ Win（有人 >= 4 且領先 >= 2）

**自動支持的所有情況**：
- ✅ 所有基本分數組合
- ✅ 所有 Deuce 情況（3-3, 4-4, 5-5, ...）
- ✅ 所有 Advantage 情況（4-3, 3-4, 5-4, 6-5, ...）
- ✅ 所有 Win 情況（4-0, 4-1, 4-2, 5-3, 6-4, 10-8, ...）
- ✅ 雙向對稱（player1 和 player2）

### 可選的額外測試（僅為驗證，非必需）

這些測試不會驅動新功能，只是驗證現有實作的穩健性：

- [ ] Advantage 後再得分 → Win（5-3）- 已自動支持
- [ ] Advantage 後失分 → 回到 Deuce（4-4）- 已自動支持
- [ ] Player2 獲勝（0-4）- 已自動支持
- [ ] 其他獲勝情況（4-1, 4-2）- 已自動支持

**Kent Beck 的建議**：
> "當測試變成驗證而非驅動時，就是停止的時候了。"

### 設計演進完成

**最終架構**：
- [x] 狀態追蹤（player scores）✅
- [x] 輔助函式 #1：`getScoreName()` ✅（Round 3）
- [x] 輔助函式 #2：`getLeadingPlayer()` ✅（Round 8）
- [x] 平手邏輯（Deuce + X-All）✅
- [x] 不平手邏輯（Win → Advantage → X-Y）✅
- [x] 優先級正確 ✅
- [x] 無重複 ✅
- [x] 結構清晰 ✅

**TDD 會話成功結束！** ✨

---

## 📖 網球計分規則提醒

僅供參考，不要過度設計：

- 0 分 = "Love"
- 1 分 = "15"
- 2 分 = "30"
- 3 分 = "40"
- 平手時有特殊名稱（例如 15-15 = "Fifteen-All"）
- 雙方都到 40 = "Deuce"
- Deuce 後領先 1 分 = "Advantage"
- 領先 2 分以上贏得比賽 = "Win"

**Kent Beck 的建議**：不要現在就想這些！讓測試告訴你需要什麼。
