const { NOTICES } = require('./config');
const { notifyWithPromise } = require('./notifier');
const { printNotice, printHeader, printLog, printAnalysis } = require('./logger');
const { NoticeAnalyzer } = require('./analytics');

async function run() {
  const log = [];
  const startedAt = Date.now();

  const register = (record) => {
    log.push(record);
    printNotice(record);
  };

  printHeader('async/await');

  try {
    register(await notifyWithPromise(NOTICES[0], startedAt));
    register(await notifyWithPromise(NOTICES[1], startedAt));
    register(await notifyWithPromise(NOTICES[2], startedAt));
    register(await notifyWithPromise(NOTICES[3], startedAt));
    register(await notifyWithPromise(NOTICES[4], startedAt));
    register(await notifyWithPromise(NOTICES[5], startedAt));
    register(await notifyWithPromise(NOTICES[6], startedAt));
    register(await notifyWithPromise(NOTICES[7], startedAt));
  } catch (error) {
    console.error(error.message);
  }

  return log;
}

if (require.main === module) {
  run().then((log) => {
    printLog('async/await', log);
    printAnalysis('async/await', new NoticeAnalyzer(log).summary());
  });
}
