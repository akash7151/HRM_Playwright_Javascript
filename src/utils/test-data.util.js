const { readJson } = require('./json-reader.util');

/**
 * Load test data from JSON files in test-data/
 * @param {string} fileName - e.g. 'login-data.json'
 * @returns {object}
 */
function getTestData(fileName) {
  return readJson(fileName);
}

/**
 * Load a keyed section from a JSON test data file
 * @param {string} fileName
 * @param {string} key
 * @returns {unknown}
 */
function getTestDataByKey(fileName, key) {
  const data = readJson(fileName);
  if (!(key in data)) {
    throw new Error(`Key "${key}" not found in test data file: ${fileName}`);
  }
  return data[key];
}

module.exports = { getTestData, getTestDataByKey };
