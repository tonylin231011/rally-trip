// Real tennis scoring for the Grand Slam match mode.
// Pure state: no DOM, no timers, deterministic for tests.
// Single set. "short" is a four-game set with a tie-break at 3-3; "standard"
// is a six-game set with a tie-break at 6-6. Every game uses real advantage
// scoring (deuce / advantage), and the tie-break uses 7 points, win by two.

export const FORMATS = {
  short: { id: 'short', label: '短盘', rule: '先到 4 局 · 3-3 抢七', games: 4, tiebreakAt: 3, tbPoints: 7 },
  standard: { id: 'standard', label: '标准盘', rule: '先到 6 局 · 6-6 抢七', games: 6, tiebreakAt: 6, tbPoints: 7 }
};
const POINTS = ['0', '15', '30', '40'];

export class TennisScore {
  constructor(format = 'short', firstServer = 0) {
    this.format = FORMATS[format] || FORMATS.short;
    this.sets = [0, 0];
    this.games = [0, 0];
    this.points = [0, 0];
    this.tiebreak = false;
    this.tbPlayed = 0;
    this.tbScore = null;
    this.tbInitialServer = firstServer | 0;
    this.server = firstServer | 0;
    this.history = [];
    this.finished = false;
    this.winner = null;
  }
  get currentServer() {
    if (!this.tiebreak) return this.server;
    if (this.tbPlayed === 0) return this.tbInitialServer;
    // ITF tie-break service order: A serves point 1, then B serves 2-3,
    // A serves 4-5, B serves 6-7, and so on.
    const turn = Math.floor((this.tbPlayed + 1) / 2);
    return turn % 2 ? 1 - this.tbInitialServer : this.tbInitialServer;
  }
  pointLabels() {
    if (this.tiebreak) return [String(this.points[0]), String(this.points[1])];
    const [a, b] = this.points;
    if (a >= 3 && b >= 3) return a === b ? ['40', '40'] : a > b ? ['AD', '40'] : ['40', 'AD'];
    return [POINTS[Math.min(a, 3)], POINTS[Math.min(b, 3)]];
  }
  get pointText() { const l = this.pointLabels(); return l[0] + ' - ' + l[1]; }
  get gameText() { return this.games[0] + ' - ' + this.games[1]; }
  get setText() { return this.sets[0] + ' - ' + this.sets[1]; }
  get breakPoint() {
    if (this.finished || this.tiebreak) return false;
    const receiver = 1 - this.server;
    return this.points[receiver] >= 3 && this.points[receiver] > this.points[this.server];
  }
  // Context label for a player about to win this point: 局点 / 破发点 / 盘点.
  contextFor(idx) {
    if (this.finished) return null;
    if (this.tiebreak) {
      const need = this.format.tbPoints;
      if (this.points[idx] >= need - 1 && this.points[idx] > this.points[1 - idx]) return '盘点';
      return null;
    }
    if (!(this.points[idx] >= 3 && this.points[idx] > this.points[1 - idx])) return null;
    const wg = this.games[idx] + 1, og = this.games[1 - idx];
    if (wg >= this.format.games && wg - og >= 2) return '盘点';
    return idx !== this.server ? '破发点' : '局点';
  }
  snapshot() {
    return {
      sets: [...this.sets], games: [...this.games], points: [...this.points],
      tiebreak: this.tiebreak, tbPlayed: this.tbPlayed, server: this.currentServer,
      labels: this.pointLabels(), finished: this.finished, winner: this.winner
    };
  }
  award(idx) {
    if (this.finished) return { ignored: true, winner: this.winner };
    idx = idx ? 1 : 0;
    const opp = 1 - idx, before = this.snapshot(), wasTiebreak = this.tiebreak;
    let gameWon = false, setWon = false, matchWon = false, context = this.contextFor(idx);
    this.points[idx]++;
    if (this.tiebreak) {
      this.tbPlayed++;
      if (this.points[idx] >= this.format.tbPoints && this.points[idx] - this.points[opp] >= 2) {
        this.tbScore = [this.points[idx], this.points[opp]];
        this.games[idx]++;
        this.sets[idx]++;
        gameWon = setWon = matchWon = true;
        this.finished = true; this.winner = idx;
      }
    } else if (this.points[idx] >= 4 && this.points[idx] - this.points[opp] >= 2) {
      gameWon = true;
      this.games[idx]++;
      this.points = [0, 0];
      const g = this.games[idx], go = this.games[opp], nextServer = 1 - this.server;
      if (g >= this.format.games && g - go >= 2) {
        setWon = true; matchWon = true; this.sets[idx]++;
        this.finished = true; this.winner = idx;
      } else if (g === this.format.tiebreakAt && go === this.format.tiebreakAt) {
        this.tiebreak = true; this.tbPlayed = 0; this.tbInitialServer = nextServer; this.server = nextServer;
      } else this.server = nextServer;
    }
    const result = {
      winner: idx, gameWon, setWon, matchWon, tiebreak: wasTiebreak, context,
      before, after: this.snapshot(), summary: this.summary()
    };
    this.history.push(result);
    return result;
  }
  summary() {
    if (this.finished) {
      const w = this.winner, l = 1 - w;
      if (this.tbScore) return `${this.games[w]}-${this.games[l]}（抢七 ${this.tbScore[w]}-${this.tbScore[l]}）`;
      return `${this.games[w]}-${this.games[l]}`;
    }
    if (this.tiebreak) return `${this.games[0]}-${this.games[1]} · 抢七 ${this.points[0]}-${this.points[1]}`;
    return `${this.games[0]}-${this.games[1]}`;
  }
}
