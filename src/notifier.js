// Si el instante ya paso, la espera es cero y el aviso suena de una vez
function delayFor(notice, startedAt) {
  return Math.max(0, notice.scheduledAt - (Date.now() - startedAt));
}

function createRecord(notice, startedAt) {
  const firedAt = Date.now() - startedAt;

  return {
    id: notice.id,
    kind: notice.kind,
    scheduledAt: notice.scheduledAt,
    firedAt,
    drift: firedAt - notice.scheduledAt,
  };
}

function notifyWithCallback(notice, startedAt, done) {
  setTimeout(() => {
    try {
      done(null, createRecord(notice, startedAt));
    } catch (error) {
      done(error);
    }
  }, delayFor(notice, startedAt));
}

function notifyWithPromise(notice, startedAt) {
  return new Promise((resolve, reject) => {
    notifyWithCallback(notice, startedAt, (error, record) => {
      return error ? reject(error) : resolve(record);
    });
  });
}

module.exports = { notifyWithCallback, notifyWithPromise };
