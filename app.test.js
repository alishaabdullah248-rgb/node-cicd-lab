//
const test = require('node:test');
const assert = require('node:assert');
const { getStudentInfo } = require('./app');

test('Student ID should be 102', () => {
  const student = getStudentInfo();
  assert.strictEqual(student.id, 102);
});

test('Student name should be Sara Khan', () => {
  const student = getStudentInfo();
  assert.strictEqual(student.name, 'Sara Khan');
});

test('Student course should be Computer Science', () => {
  const student = getStudentInfo();
  assert.strictEqual(student.course, 'Computer Science');
});

test('Student semester should be 6', () => {
  const student = getStudentInfo();
  assert.strictEqual(student.semester, 6);
});
