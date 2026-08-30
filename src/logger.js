function printNotice(record) {
  const firedAt = String(record.firedAt).padStart(4);

  console.log(
    `[${firedAt} ms] ${record.id} (${record.kind}) ` +
    `programado: ${record.scheduledAt} ms | ddrift ${record.drift} ms`
  );
}

function printHeader(style) {
  console.log(`\n=== ${style} ===`);
}

function printLog(style, log) {
  console.log(`\n--- BITACORA (${style}): ${log.length} Avisos ---`);
  console.table(log);
}

function printAnalysis(style, analysis) {
  console.log(`\n=== ANALISIS (${style}) ===`);
  console.log(`\n[reduce] Desviacion Promedio: ${analysis.averageDrift.toFixed(2)} ms`);
  console.log(`\n[filter+map] Avisos encima de${analysis.threshold} ms:`);
  console.log(analysis.flaggedIds.length ? `  ${analysis.flaggedIds.join(', ')}` : '  (none)');
  console.log('\n[find] Primer aviso ejecutado despues de otro programado mas tarde:');

  if (analysis.outOfOrder) {
    const { id, scheduledAt, firedAt } = analysis.outOfOrder;
    console.log(`  ${id} -> Programado para ${scheduledAt} ms, Corrido a los ${firedAt} ms`);
  } else {
    console.log('  (Nada)');
  }
}

module.exports = { printNotice, printHeader, printLog, printAnalysis };
