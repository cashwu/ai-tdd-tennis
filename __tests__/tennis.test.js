// Tennis Scoring TDD Tests
const TennisGame = require('../src/TennisGame');

describe('Tennis Game', () => {
  test('比賽開始時的分數應該是 Love-All', () => {
    // 【測試目的】：驗證新比賽開始時，兩位球員都還沒得分的初始狀態
    // 【測試內容】：建立新的網球比賽，取得目前分數
    // 【預期行為】：應該回傳 "Love-All"（網球術語表示 0-0）

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽，兩位球員：player1 和 player2
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：比賽剛開始，分數應該是 "Love-All"
    expect(score).toBe('Love-All'); // 【確認】：初始分數為 Love-All
  });

  test('球員 1 得一分後，分數應該是 Fifteen-Love', () => {
    // 【測試目的】：驗證當球員 1 贏得一分後，計分系統能正確顯示分數
    // 【測試內容】：建立新比賽，讓球員 1 得一分，取得分數
    // 【預期行為】：應該回傳 "Fifteen-Love"（15-0）
    // 【設計意圖】：這個測試會逼出 wonPoint() 方法和計分邏輯

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：球員 1 贏得一分
    game.wonPoint('player1');
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：球員 1 得一分，分數應該是 "Fifteen-Love"
    expect(score).toBe('Fifteen-Love'); // 【確認】：15-0 的網球術語
  });

  test('球員 2 得一分後，分數應該是 Love-Fifteen', () => {
    // 【測試目的】：三角測量 - 驗證 wonPoint() 對球員 2 也正確工作
    // 【測試內容】：建立新比賽，讓球員 2 得一分，取得分數
    // 【預期行為】：應該回傳 "Love-Fifteen"（0-15）
    // 【設計意圖】：驗證對稱性，確保兩個球員的得分邏輯都正確

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：球員 2 贏得一分
    game.wonPoint('player2');
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：球員 2 得一分，分數應該是 "Love-Fifteen"
    expect(score).toBe('Love-Fifteen'); // 【確認】：0-15 的網球術語
  });

  test('球員 1 得兩分後，分數應該是 Thirty-Love', () => {
    // 【測試目的】：驗證重構後的設計是否容易擴展
    // 【測試內容】：建立新比賽，讓球員 1 得兩分，取得分數
    // 【預期行為】：應該回傳 "Thirty-Love"（30-0）
    // 【設計意圖】：測試 getScoreName() 是否只需加一行就能支持新分數

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：球員 1 贏得兩分
    game.wonPoint('player1');
    game.wonPoint('player1');
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：球員 1 得兩分，分數應該是 "Thirty-Love"
    expect(score).toBe('Thirty-Love'); // 【確認】：30-0 的網球術語
  });

  test('球員 1 得三分後，分數應該是 Forty-Love', () => {
    // 【測試目的】：完成基本分數序列（Love, Fifteen, Thirty, Forty）
    // 【測試內容】：建立新比賽，讓球員 1 得三分，取得分數
    // 【預期行為】：應該回傳 "Forty-Love"（40-0）
    // 【設計意圖】：繼續驗證設計的擴展性，預期也只需加一行

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：球員 1 贏得三分
    game.wonPoint('player1');
    game.wonPoint('player1');
    game.wonPoint('player1');
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：球員 1 得三分，分數應該是 "Forty-Love"
    expect(score).toBe('Forty-Love'); // 【確認】：40-0 的網球術語
  });

  test('雙方各得三分後，分數應該是 Deuce', () => {
    // 【測試目的】：引入網球計分的第一個特殊規則 - Deuce
    // 【測試內容】：建立新比賽，讓雙方各得三分，取得分數
    // 【預期行為】：應該回傳 "Deuce"（不是 "Forty-All"）
    // 【設計意圖】：這個測試會挑戰目前的平手邏輯，逼出特殊處理

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：雙方各得三分（交替得分）
    game.wonPoint('player1');
    game.wonPoint('player2');
    game.wonPoint('player1');
    game.wonPoint('player2');
    game.wonPoint('player1');
    game.wonPoint('player2');
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：雙方都 40 分（3-3）時，應該是 "Deuce"
    expect(score).toBe('Deuce'); // 【確認】：網球特殊規則 - Deuce
  });

  test('Deuce 後球員 1 得分，應該是 Advantage player1', () => {
    // 【測試目的】：引入網球計分的第二個特殊規則 - Advantage
    // 【測試內容】：建立新比賽，達到 Deuce 後，讓球員 1 得分
    // 【預期行為】：應該回傳 "Advantage player1"
    // 【設計意圖】：這個測試會挑戰目前的不平手邏輯，逼出 Advantage 處理

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：雙方各得三分（達到 Deuce：3-3）
    game.wonPoint('player1');
    game.wonPoint('player2');
    game.wonPoint('player1');
    game.wonPoint('player2');
    game.wonPoint('player1');
    game.wonPoint('player2');
    // 【執行】：球員 1 再得一分（4-3）
    game.wonPoint('player1');
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：Deuce 後領先 1 分，應該是 "Advantage player1"
    expect(score).toBe('Advantage player1'); // 【確認】：網球特殊規則 - Advantage
  });

  test('球員 1 直接得四分應該獲勝', () => {
    // 【測試目的】：引入網球計分的最後核心規則 - Win（獲勝）
    // 【測試內容】：建立新比賽，讓球員 1 直接得四分（最簡單的獲勝情況）
    // 【預期行為】：應該回傳 "Win for player1"
    // 【設計意圖】：這個測試會建立 Win 判斷邏輯基礎（>= 4 分且領先 >= 2 分）

    // Given - 準備測試資料
    // 【準備】：建立一個新的網球比賽
    const game = new TennisGame('player1', 'player2');

    // When - 執行測試
    // 【執行】：球員 1 連續得四分（4-0）
    game.wonPoint('player1'); // 1-0: Fifteen-Love
    game.wonPoint('player1'); // 2-0: Thirty-Love
    game.wonPoint('player1'); // 3-0: Forty-Love
    game.wonPoint('player1'); // 4-0: Win!
    // 【執行】：取得目前的比賽分數
    const score = game.getScore();

    // Then - 驗證結果
    // 【驗證】：球員 1 得四分且領先 4 分，應該獲勝
    expect(score).toBe('Win for player1'); // 【確認】：網球獲勝規則
  });
});
