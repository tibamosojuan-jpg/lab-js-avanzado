const { NOTICES, CRITICAL_DRIFT_MS } = require('./config');
const { notifyWithPromise } = require('./notifier');
const { printNotice, printHeader, printLog, printAnalysis } = require('./logger');
const { NoticeAnalyzer } = require('./analytics');

function validate(record) {
  if (record.drift > CRITICAL_DRIFT_MS) {
    throw new Error(`Critical drift on ${record.id}: ${record.drift} ms`);
  }

  return record;
}

function buildChain(log, startedAt) {
  const register = (record) => {
    log.push(record);
    printNotice(record);

    return record;
  };

  return NOTICES.reduce(
    (chain, notice) => chain
      .then(() => notifyWithPromise(notice, startedAt))
      .then((record) => validate(register(record))),
    Promise.resolve()
  );
}

function runWithoutCatch() {
  const log = [];
  const startedAt = Date.now();

  printHeader('edge case: unhandled rejection');

  // Observador de laboratorio: sin el, Node termina el proceso y no alcanzamos a inspeccionar el log
  process.on('unhandledRejection', (error) => {
    console.log(`\nUnhandled rejection: ${error.message}`);
    printLog('truncated', log);
    printAnalysis('truncated log', new NoticeAnalyzer(log).summary());
    process.exit(1);
  });

  buildChain(log, startedAt);
}

function runWithCatch() {
  const log = [];
  const startedAt = Date.now();

  printHeader('control: same chain with catch');

  return buildChain(log, startedAt)
    .catch((error) => console.log(`\nCaught: ${error.message}`))
    .then(() => {
      printLog('truncated', log);
      printAnalysis('truncated log', new NoticeAnalyzer(log).summary());
    });
}

if (require.main === module) {
  if (process.argv[2] === 'catch') {
    runWithCatch();
  } else {
    runWithoutCatch();
  }
}
