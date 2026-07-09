const fs = require('fs');
const path = require('path');

function readJson(filePath) {
  const absolutePath = path.isAbsolute(filePath)
    ? filePath
    : path.resolve(__dirname, '../../test-data', filePath);
  const content = fs.readFileSync(absolutePath, 'utf-8');
  return JSON.parse(content);
}

function writeJson(filePath, data) {
  const absolutePath = path.isAbsolute(filePath)
    ? filePath
    : path.resolve(__dirname, '../../test-data', filePath);
  fs.writeFileSync(absolutePath, JSON.stringify(data, null, 2), 'utf-8');
}

module.exports = { readJson, writeJson };
