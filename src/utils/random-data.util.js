const { faker } = require('@faker-js/faker');

function randomString(length = 8) {
  return faker.string.alphanumeric(length);
}

function randomFirstName() {
  return faker.person.firstName();
}

function randomLastName() {
  return faker.person.lastName();
}

function randomEmail() {
  return faker.internet.email().toLowerCase();
}

function randomUsername() {
  return `user_${faker.string.alphanumeric(8).toLowerCase()}`;
}

function randomPassword(length = 12) {
  return faker.internet.password({ length });
}

function randomEmployeeId() {
  return faker.string.numeric(4);
}

function randomPhone() {
  return faker.phone.number();
}

function randomText(sentences = 1) {
  return faker.lorem.sentence(sentences);
}

function randomNumber(min = 1, max = 100) {
  return faker.number.int({ min, max });
}

module.exports = {
  randomString,
  randomFirstName,
  randomLastName,
  randomEmail,
  randomUsername,
  randomPassword,
  randomEmployeeId,
  randomPhone,
  randomText,
  randomNumber,
};
