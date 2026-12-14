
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

module.exports = {
  getStudentInfo,
  displayStudent
};

if (require.main === module) {
  displayStudent();
}

