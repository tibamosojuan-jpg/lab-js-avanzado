function printNotice(record) {
  const firedAt = String(record.firedAt).padStart(4);

  console.log(
    `[${firedAt} ms] ${record.id} (${record.kind}) ` +
    `scheduled: ${record.scheduledAt} ms | drift: ${record.drift} ms`
  );
}

function printHeader(style) {
  console.log(`\n=== ${style} ===`);
}

function printLog(style, log) {
  console.log(`\n--- LOG (${style}): ${log.length} notices ---`);
  console.table(log);
}

function printAnalysis(style, analysis) {
  console.log(`\n=== ANALYSIS (${style}) ===`);
  console.log(`\n[reduce] Average drift: ${analysis.averageDrift.toFixed(2)} ms`);
  console.log(`\n[filter+map] Notices above ${analysis.threshold} ms:`);
  console.log(analysis.flaggedIds.length ? `  ${analysis.flaggedIds.join(', ')}` : '  (none)');
  console.log('\n[find] First notice fired out of order:');

  if (analysis.outOfOrder) {
    const { id, scheduledAt, firedAt } = analysis.outOfOrder;
    console.log(`  ${id} -> scheduled for ${scheduledAt} ms, fired at ${firedAt} ms`);
  } else {
    console.log('  (none)');
  }
}

module.exports = { printNotice, printHeader, printLog, printAnalysis };
