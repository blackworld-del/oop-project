import fs from 'fs';
import Student from '../models/Student.js';
import UndergraduateStudent from '../models/UndergraduateStudent.js';
import GraduateStudent from '../models/GraduateStudent.js';
import Course from '../models/Course.js';
import Grade from '../models/Grade.js';

export default class FileService {
  constructor(filename = 'students_data.json') {
    this.filename = filename;
  }

  save(students) {
    try {
      const data = students.map(student => student.toJSON());
      fs.writeFileSync(this.filename, JSON.stringify(data, null, 2));
      console.log(`\n✓ Data saved to ${this.filename}`);
      return true;
    } catch (error) {
      console.error(`Error saving data: ${error.message}`);
      return false;
    }
  }

  load() {
    try {
      if (!fs.existsSync(this.filename)) {
        console.log(`No existing data file found.`);
        return [];
      }

      const data = JSON.parse(fs.readFileSync(this.filename, 'utf8'));
      console.log(`✓ Loaded ${data.length} students from ${this.filename}`);
      return data;
    } catch (error) {
      console.error(`Error loading data: ${error.message}`);
      return [];
    }
  }

  static reconstructStudent(studentData) {
    let student;
    
    if (studentData.studentType === "UndergraduateStudent") {
      student = new UndergraduateStudent(studentData.studentId, studentData.name, studentData.age);
    } else if (studentData.studentType === "GraduateStudent") {
      student = new GraduateStudent(studentData.studentId, studentData.name, studentData.age);
    } else {
      student = new Student(studentData.studentId, studentData.name, studentData.age);
    }

    student.grades = studentData.grades || [];
    
    if (studentData.courses) {
      studentData.courses.forEach(courseData => {
        const course = new Course(courseData.courseCode, courseData.courseName, courseData.credits);
        const grade = new Grade(course, courseData.score);
        student.addCourseGrade(grade);
      });
    }

    return student;
  }
}
