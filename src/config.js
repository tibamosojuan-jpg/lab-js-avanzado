const NOTICES = [
    { id: 'notice-1', kind: 'long', scheduledAt: 300 },
    { id: 'notice-2', kind: 'short', scheduledAt: 120 },
    { id: 'notice-3', kind: 'short', scheduledAt: 120 },
    { id: 'notice-4', kind: 'long', scheduledAt: 500 },
    { id: 'notice-5', kind: 'long', scheduledAt: 505 },
    { id: 'notice-6', kind: 'short', scheduledAt: 50 },
    { id: 'notice-7', kind: 'long', scheduledAt: 800 },
    { id: 'notice-8', kind: 'long', scheduledAt: 802 },
];

const DRIFT_THRESHOLD_MS = 100;
const CRITICAL_DRIFT_MS = 300;

module.exports = { NOTICES, DRIFT_THRESHOLD_MS, CRITICAL_DRIFT_MS };
