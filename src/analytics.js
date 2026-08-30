const { DRIFT_THRESHOLD_MS } = require('./config');

class NoticeAnalyzer {
  constructor(log, threshold = DRIFT_THRESHOLD_MS) {
    if (!Array.isArray(log)) {
      throw new TypeError('log must be an array of notice records');
    }

    if (!Number.isFinite(threshold)) {
      throw new TypeError('threshold must be a finite number');
    }

    this.log = log;
    this.threshold = threshold;
  }

  averageDrift() {
    if (this.log.length === 0) return 0;

    const total = this.log.reduce(
      (sum, record) => sum + (record.firedAt - record.scheduledAt),
      0
    );

    return total / this.log.length;
  }

  idsAboveThreshold() {
    return this.log
      .filter((record) => record.drift > this.threshold)
      .map((record) => record.id);
  }

  // Fuera de orden: un aviso anterior pedia un instante mas tardio que este
  firstOutOfOrder() {
    return this.log.find((record, index) =>
      this.log.slice(0, index).some((earlier) => earlier.scheduledAt > record.scheduledAt)
    );
  }

  summary() {
    return {
      threshold: this.threshold,
      averageDrift: this.averageDrift(),
      flaggedIds: this.idsAboveThreshold(),
      outOfOrder: this.firstOutOfOrder(),
    };
  }
}

module.exports = { NoticeAnalyzer };
