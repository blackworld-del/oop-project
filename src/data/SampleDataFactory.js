import UndergraduateStudent from '../models/UndergraduateStudent.js';
import GraduateStudent from '../models/GraduateStudent.js';
import Course from '../models/Course.js';
import Grade from '../models/Grade.js';

export default class SampleDataFactory {
    static createCourses() {
      return {
        cs101: new Course("CS101", "Introduction to Programming", 3),
        math201: new Course("MATH201", "Calculus I", 4),
        eng102: new Course("ENG102", "English Composition", 3),
        phys150: new Course("PHYS150", "Physics I", 4),
        cs502: new Course("CS502", "Advanced Algorithms", 3),
        cs601: new Course("CS601", "Machine Learning", 4)
      };
    }
  
    static createSampleStudents() {
      const courses = this.createCourses();
      const students = [];
  
      const student1 = new UndergraduateStudent("S001", "Alice Johnson", 20);
      student1.addGrade(85);
      student1.addGrade(92);
      student1.addGrade(78);
      students.push(student1);

      const student2 = new UndergraduateStudent("S002", "Bob Smith", 21);
      student2.addGrade(90);
      student2.addGrade(88);
      student2.addGrade(95);
      students.push(student2);

      const student3 = new UndergraduateStudent("S003", "Charlie Brown", 19);
      student3.addCourseGrade(new Grade(courses.cs101, 88));
      student3.addCourseGrade(new Grade(courses.math201, 92));
      student3.addCourseGrade(new Grade(courses.eng102, 85));
      students.push(student3);
  
      const undergrad1 = new UndergraduateStudent("U001", "Diana Prince", 20);
      undergrad1.addCourseGrade(new Grade(courses.cs101, 95));
      undergrad1.addCourseGrade(new Grade(courses.math201, 91));
      undergrad1.addCourseGrade(new Grade(courses.phys150, 88));
      students.push(undergrad1);
  
      const undergrad2 = new UndergraduateStudent("U002", "Ethan Hunt", 22);
      undergrad2.addCourseGrade(new Grade(courses.cs101, 78));
      undergrad2.addCourseGrade(new Grade(courses.eng102, 82));
      undergrad2.addCourseGrade(new Grade(courses.phys150, 75));
      students.push(undergrad2);
  
      const grad1 = new GraduateStudent("G001", "Fiona Clark", 24);
      grad1.addCourseGrade(new Grade(courses.cs502, 96));
      grad1.addCourseGrade(new Grade(courses.cs601, 94));
      students.push(grad1);
  
      const grad2 = new GraduateStudent("G002", "George Miller", 26);
      grad2.addCourseGrade(new Grade(courses.cs502, 87));
      grad2.addCourseGrade(new Grade(courses.cs601, 90));
      students.push(grad2);
  
      return students;
    }
  }