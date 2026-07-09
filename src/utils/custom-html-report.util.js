const fs = require('fs');
const path = require('path');

function flattenTests(suites = []) {
  const results = [];

  for (const suite of suites) {
    if (suite.specs) {
      for (const spec of suite.specs) {
        for (const test of spec.tests) {
          for (const result of test.results) {
            results.push({
              title: `${suite.title} › ${spec.title}`,
              status: result.status,
              duration: result.duration,
              errors: result.errors,
            });
          }
        }
      }
    }
    if (suite.suites) {
      results.push(...flattenTests(suite.suites));
    }
  }

  return results;
}

function statusColor(status) {
  switch (status) {
    case 'passed':
      return '#22c55e';
    case 'failed':
      return '#ef4444';
    case 'skipped':
      return '#f59e0b';
    case 'flaky':
      return '#8b5cf6';
    default:
      return '#6b7280';
  }
}

function generateCustomHtmlReport(
  jsonPath = 'reports/test-results.json',
  outputPath = 'reports/custom/index.html',
) {
  const absoluteJson = path.resolve(jsonPath);
  const absoluteOutput = path.resolve(outputPath);

  if (!fs.existsSync(absoluteJson)) {
    throw new Error(`Test results JSON not found: ${absoluteJson}`);
  }

  const report = JSON.parse(fs.readFileSync(absoluteJson, 'utf-8'));
  const stats = report.stats ?? {
    expected: 0,
    unexpected: 0,
    flaky: 0,
    skipped: 0,
    duration: 0,
  };
  const tests = flattenTests(report.suites);
  const total = stats.expected + stats.unexpected + stats.flaky + stats.skipped;
  const passRate = total > 0 ? ((stats.expected / total) * 100).toFixed(1) : '0.0';
  const durationSec = (stats.duration / 1000).toFixed(2);
  const env = process.env.ENV || 'qa';
  const generatedAt = new Date().toLocaleString();

  const testRows = tests
    .map(
      (test) => `
      <tr>
        <td>${test.title}</td>
        <td><span class="badge" style="background:${statusColor(test.status)}">${test.status}</span></td>
        <td>${(test.duration / 1000).toFixed(2)}s</td>
        <td class="error">${test.errors?.[0]?.message?.slice(0, 120) ?? '-'}</td>
      </tr>`,
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>OrangeHRM Automation Report</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f4f6f9; color: #1f2937; }
    .header { background: linear-gradient(135deg, #ff7b1a, #e65100); color: #fff; padding: 32px 40px; }
    .header h1 { font-size: 28px; margin-bottom: 8px; }
    .header p { opacity: 0.9; }
    .container { max-width: 1200px; margin: 0 auto; padding: 32px 24px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 32px; }
    .card { background: #fff; border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .card .label { font-size: 13px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; }
    .card .value { font-size: 32px; font-weight: 700; margin-top: 8px; }
    .passed { color: #22c55e; } .failed { color: #ef4444; } .skipped { color: #f59e0b; }
    table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    th { background: #1f2937; color: #fff; padding: 14px 16px; text-align: left; font-size: 13px; }
    td { padding: 12px 16px; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
    tr:hover td { background: #f9fafb; }
    .badge { color: #fff; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .error { color: #ef4444; font-size: 12px; }
    .footer { text-align: center; padding: 24px; color: #9ca3af; font-size: 13px; }
    .meta { display: flex; gap: 24px; flex-wrap: wrap; margin-top: 12px; font-size: 14px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>OrangeHRM Enterprise Automation Report</h1>
    <p>Custom HTML Execution Summary</p>
    <div class="meta">
      <span>Environment: <strong>${env.toUpperCase()}</strong></span>
      <span>Generated: <strong>${generatedAt}</strong></span>
      <span>Duration: <strong>${durationSec}s</strong></span>
    </div>
  </div>
  <div class="container">
    <div class="cards">
      <div class="card"><div class="label">Total Tests</div><div class="value">${total}</div></div>
      <div class="card"><div class="label">Passed</div><div class="value passed">${stats.expected}</div></div>
      <div class="card"><div class="label">Failed</div><div class="value failed">${stats.unexpected}</div></div>
      <div class="card"><div class="label">Skipped</div><div class="value skipped">${stats.skipped}</div></div>
      <div class="card"><div class="label">Pass Rate</div><div class="value">${passRate}%</div></div>
    </div>
    <table>
      <thead>
        <tr><th>Test</th><th>Status</th><th>Duration</th><th>Error</th></tr>
      </thead>
      <tbody>${testRows || '<tr><td colspan="4">No test results found</td></tr>'}</tbody>
    </table>
  </div>
  <div class="footer">OrangeHRM Enterprise Automation Framework &bull; Playwright + TypeScript</div>
</body>
</html>`;

  fs.mkdirSync(path.dirname(absoluteOutput), { recursive: true });
  fs.writeFileSync(absoluteOutput, html, 'utf-8');
  return absoluteOutput;
}

module.exports = { generateCustomHtmlReport };
