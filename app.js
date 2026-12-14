function getStudentInfo() {
  return {
    id: 102,
    name: 'Sara Khan',
    course: 'Computer Science',
    semester: 6
  };
}

function displayStudent() {
  const student = getStudentInfo();

  console.log('================================');
  console.log('     STUDENT MANAGEMENT APP');
  console.log('================================');
  console.log('Student ID:', student.id);
  console.log('Student Name:', student.name);
  console.log('Course:', student.course);
  console.log('Semester:', student.semester);
  console.log('================================');
  console.log('Application executed successfully!');
}

// Export functions so that test file can use them
module.exports = {
  getStudentInfo,
  displayStudent
};

// Run application only when app.js is executed directly
if (require.main === module) {
  displayStudent();
}
 executed successfully!");
