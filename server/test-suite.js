// Automated Verification Script for Student Academic & Placement Hub
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('./models/Student');
const Academic = require('./models/Academic');
const { Placement, DEFAULT_PLACEMENT_TOPICS } = require('./models/Placement');

let totalTests = 0;
let passedTests = 0;

const assert = (condition, testName) => {
  totalTests++;
  if (condition) {
    console.log(`  [PASS] Test ${totalTests}: ${testName}`);
    passedTests++;
  } else {
    console.error(`  [FAIL] Test ${totalTests}: ${testName}`);
    process.exitCode = 1;
  }
};

const runTests = async () => {
  console.log('====================================================');
  console.log('RUNNING LOGIC & SCHEMA VERIFICATION TESTS');
  console.log('====================================================\n');

  // Test 1: Bcrypt Password Hashing & Salt Verification
  console.log('--- 1. Security & Hashing Tests ---');
  const plainPassword = 'StudentSecret123';
  const hashedPassword = await bcrypt.hash(plainPassword, 10);
  assert(hashedPassword !== plainPassword, 'Password is encrypted and not plain-text');
  assert(hashedPassword.startsWith('$2'), 'Password uses standard bcrypt format');

  const passwordMatches = await bcrypt.compare(plainPassword, hashedPassword);
  assert(passwordMatches === true, 'bcrypt.compare successfully verifies correct password');

  const wrongPasswordMatches = await bcrypt.compare('WrongPassword', hashedPassword);
  assert(wrongPasswordMatches === false, 'bcrypt.compare rejects incorrect password');

  // Test 2: JWT Token Creation and Verification
  console.log('\n--- 2. JWT Authentication Tests ---');
  const dummyStudentId = '654321abcdef654321abcdef';
  const testSecret = 'secret_for_unit_tests';
  const token = jwt.sign({ studentId: dummyStudentId }, testSecret, { expiresIn: '1h' });
  assert(typeof token === 'string' && token.split('.').length === 3, 'JWT generated with 3 components (header.payload.signature)');

  const decoded = jwt.verify(token, testSecret);
  assert(decoded.studentId === dummyStudentId, 'Decoded JWT extracts matching studentId');

  let tamperedTokenFailed = false;
  try {
    jwt.verify(token + 'tampered', testSecret);
  } catch {
    tamperedTokenFailed = true;
  }
  assert(tamperedTokenFailed, 'Tampered JWT signature is rejected');

  // Test 3: Placement Topics Initialization Verification
  console.log('\n--- 3. Placement Topics Predefined List Tests ---');
  assert(DEFAULT_PLACEMENT_TOPICS.length === 10, 'Exactly 10 predefined placement topics exist');

  const requiredTopics = [
    'Data Structures and Algorithms',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Object-Oriented Programming',
    'Aptitude',
    'HTML, CSS and JavaScript',
    'React.js',
    'Node.js and Express.js',
    'MongoDB',
  ];

  const allTopicsPresent = requiredTopics.every((topic) =>
    DEFAULT_PLACEMENT_TOPICS.some((t) => t.topicName === topic)
  );
  assert(allTopicsPresent, 'All 10 required placement topics are present in DEFAULT_PLACEMENT_TOPICS');

  // Test 4: Mongoose Academic Model Validations
  console.log('\n--- 4. Mongoose Schema Validation Tests ---');
  const validAcademicDoc = new Academic({
    studentId: dummyStudentId,
    subjectName: 'Operating Systems',
    subjectCode: 'CS501',
    marksObtained: 85,
    maxMarks: 100,
    attendance: 80,
  });
  const validErr = validAcademicDoc.validateSync();
  assert(!validErr, 'Valid academic record passes schema validation');

  // Test Invalid: marksObtained > maxMarks
  const invalidMarksDoc = new Academic({
    studentId: dummyStudentId,
    subjectName: 'Operating Systems',
    subjectCode: 'CS501',
    marksObtained: 105,
    maxMarks: 100,
    attendance: 80,
  });
  const invalidMarksErr = invalidMarksDoc.validateSync();
  assert(
    invalidMarksErr && invalidMarksErr.errors['marksObtained'],
    'Academic schema rejects marksObtained exceeding maxMarks'
  );

  // Test Invalid: attendance > 100
  const invalidAttendanceDoc = new Academic({
    studentId: dummyStudentId,
    subjectName: 'Operating Systems',
    subjectCode: 'CS501',
    marksObtained: 75,
    maxMarks: 100,
    attendance: 120,
  });
  const invalidAttendanceErr = invalidAttendanceDoc.validateSync();
  assert(
    invalidAttendanceErr && invalidAttendanceErr.errors['attendance'],
    'Academic schema rejects attendance percentage exceeding 100%'
  );

  // Test Invalid: Student password length < 6
  const invalidStudentDoc = new Student({
    name: 'Rahul',
    email: 'invalid-email-format',
    password: '123',
    branch: 'IT',
    semester: 9,
    role: 'invalid_role',
  });
  const studentErr = invalidStudentDoc.validateSync();
  assert(studentErr && studentErr.errors['email'], 'Student schema rejects invalid email format');
  assert(studentErr && studentErr.errors['password'], 'Student schema rejects password shorter than 6 chars');
  assert(studentErr && studentErr.errors['semester'], 'Student schema rejects semester outside 1-8');
  assert(studentErr && studentErr.errors['role'], 'Student schema rejects invalid role value');

  // Test Valid Student Role defaults
  const defaultStudentDoc = new Student({
    name: 'Priyanshu',
    email: 'priyanshu@college.edu',
    password: 'password123',
    branch: 'IT',
    semester: 6,
  });
  assert(defaultStudentDoc.role === 'student', 'Student schema assigns default role "student"');

  console.log('\n====================================================');
  console.log(`TEST SUMMARY: ${passedTests}/${totalTests} TESTS PASSED`);
  console.log('====================================================\n');
};

runTests();
