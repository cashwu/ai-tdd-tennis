/**
 * 【功能說明】：網球比賽計分系統
 * 【實作方針】：重構後使用 getScoreName() 輔助函式
 * 【對應測試】：
 *   1. 比賽開始時的分數應該是 Love-All
 *   2. 球員 1 得一分後，分數應該是 Fifteen-Love
 *   3. 球員 2 得一分後，分數應該是 Love-Fifteen
 *   4. 球員 1 得兩分後，分數應該是 Thirty-Love
 *
 * @param {string} player1Name - 球員 1 的名字
 * @param {string} player2Name - 球員 2 的名字
 */
class TennisGame {
  constructor(player1Name, player2Name) {
    // 【初始化】：儲存兩位球員的名字
    this.player1Name = player1Name;
    this.player2Name = player2Name;

    // 【新增】：追蹤每個球員的得分次數
    this.player1Score = 0;
    this.player2Score = 0;
  }

  /**
   * 【功能說明】：記錄球員得分
   * 【實作方針】：最簡單的實作 - 只增加對應球員的分數
   *
   * @param {string} playerName - 得分的球員名字
   */
  wonPoint(playerName) {
    // 【實作】：判斷是哪個球員得分，增加對應的分數
    if (playerName === this.player1Name) {
      this.player1Score++;
    } else {
      this.player2Score++;
    }
  }

  /**
   * 【輔助函式】：將分數轉換成網球術語
   * 【重構說明】：消除 getScore() 中的硬編碼重複
   *
   * @param {number} score - 球員的分數（0, 1, 2, 3...）
   * @returns {string} - 對應的網球術語
   */
  getScoreName(score) {
    // 【實作】：目前只處理測試需要的分數
    if (score === 0) return 'Love';
    if (score === 1) return 'Fifteen';
    if (score === 2) return 'Thirty';
    if (score === 3) return 'Forty';  // 【新增】：只需加一行！
    // 其他分數還沒處理
  }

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

  /**
   * 【功能說明】：取得目前比賽分數
   * 【重構後】：使用 getScoreName() 輔助函式消除重複
   *
   * @returns {string} - 目前的比賽分數
   */
  getScore() {
    // 【重構】：用 getScoreName() 取代硬編碼

    // 平手的情況
    if (this.player1Score === this.player2Score) {
      // 【特殊規則】：雙方都 >= 3 分且平手時，顯示 "Deuce"
      if (this.player1Score >= 3) {
        return 'Deuce';
      }
      return `${this.getScoreName(this.player1Score)}-All`;
    }

    // 不平手的情況
    // 【特殊規則】：Win 判斷（最高優先級）
    if (this.player1Score >= 4 || this.player2Score >= 4) {
      const diff = Math.abs(this.player1Score - this.player2Score);
      if (diff >= 2) {
        return `Win for ${this.getLeadingPlayer()}`;
      }
    }

    // 【特殊規則】：雙方都 >= 3 分且不平手時，顯示 "Advantage"
    if (this.player1Score >= 3 && this.player2Score >= 3) {
      return `Advantage ${this.getLeadingPlayer()}`;
    }

    // 一般不平手
    const player1ScoreName = this.getScoreName(this.player1Score);
    const player2ScoreName = this.getScoreName(this.player2Score);
    return `${player1ScoreName}-${player2ScoreName}`;
  }
}

module.exports = TennisGame;
