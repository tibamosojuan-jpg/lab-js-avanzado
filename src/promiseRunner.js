const { NOTICES } = require('./config');
const { notifyWithPromise } = require('./notifier');
const { printNotice, printHeader, printLog, printAnalysis } = require('./logger');
const { NoticeAnalyzer } = require('./analytics');

function run() {
  const log = [];
  const startedAt = Date.now();

  const register = (record) => {
    log.push(record);
    printNotice(record);
  };

  printHeader('Promesas encadenadas');

  return notifyWithPromise(NOTICES[0], startedAt)
    .then((record) => register(record))
    .then(() => notifyWithPromise(NOTICES[1], startedAt))
    .then((record) => register(record))
    .then(() => notifyWithPromise(NOTICES[2], startedAt))
    .then((record) => register(record))
    .then(() => notifyWithPromise(NOTICES[3], startedAt))
    .then((record) => register(record))
    .then(() => notifyWithPromise(NOTICES[4], startedAt))
    .then((record) => register(record))
    .then(() => notifyWithPromise(NOTICES[5], startedAt))
    .then((record) => register(record))
    .then(() => notifyWithPromise(NOTICES[6], startedAt))
    .then((record) => register(record))
    .then(() => notifyWithPromise(NOTICES[7], startedAt))
    .then((record) => register(record))
    .then(() => log)
    .catch((error) => {
      console.error(error.message);
      return log;
    });
}

if (require.main === module) {
  run().then((log) => {
    printLog('Promesas encadenadas', log);
    printAnalysis('Promesas encadenadas', new NoticeAnalyzer(log).summary());
  });
}
