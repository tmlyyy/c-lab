// Size boundaries apply before the source enters either worker.
export const sourceLimit = 65536;
export const diagnosticLimit = 16384;
export const styleReportLimit = 80;

export function sourceFits(source) {
  return typeof source === 'string' && source.length <= sourceLimit &&
    new TextEncoder().encode(source).length <= sourceLimit;
}

export function trimDiagnostic(detail) {
  return typeof detail === 'string' ? detail.slice(0, diagnosticLimit) : '';
}

export function limitStyleReport(diagnostics) {
  // Keep errors ahead of notices. A truncated report containing errors still fails submission.
  return diagnostics.filter(error => error.name !== 'INVALID_HEADER')
    .sort((a, b) => Number(b.level === 'Error') - Number(a.level === 'Error'))
    .slice(0, styleReportLimit)
    .map(error => ({
      name: error.name,
      level: error.level,
      text: error.text.slice(0, 512),
      highlights: error.highlights.slice(0, 4).map(({lineno, column}) => ({lineno, column})),
    }));
}
