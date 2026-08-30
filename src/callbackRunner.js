const { NOTICES } = require('./config');
const { notifyWithCallback } = require('./notifier');
const { printNotice, printHeader, printLog, printAnalysis } = require('./logger');
const { NoticeAnalyzer } = require('./analytics');

function run(done) {
  const log = [];
  const startedAt = Date.now();

  const register = (record) => {
    log.push(record);
    printNotice(record);
  };

  printHeader('Callbacks anidados');

  notifyWithCallback(NOTICES[0], startedAt, (error, record) => {
    if (error) return done(error);
    register(record);
    notifyWithCallback(NOTICES[1], startedAt, (error, record) => {
      if (error) return done(error);
      register(record);
      notifyWithCallback(NOTICES[2], startedAt, (error, record) => {
        if (error) return done(error);
        register(record);
        notifyWithCallback(NOTICES[3], startedAt, (error, record) => {
          if (error) return done(error);
          register(record);
          notifyWithCallback(NOTICES[4], startedAt, (error, record) => {
            if (error) return done(error);
            register(record);
            notifyWithCallback(NOTICES[5], startedAt, (error, record) => {
              if (error) return done(error);
              register(record);
              notifyWithCallback(NOTICES[6], startedAt, (error, record) => {
                if (error) return done(error);
                register(record);
                notifyWithCallback(NOTICES[7], startedAt, (error, record) => {
                  if (error) return done(error);
                  register(record);
                  done(null, log);
                });
              });
            });
          });
        });
      });
    });
  });
}

if (require.main === module) {
  run((error, log) => {
    if (error) return console.error(error.message);
    printLog('Callbacks anidados', log);
    printAnalysis('Callbacks anidados', new NoticeAnalyzer(log).summary());
  });
}
