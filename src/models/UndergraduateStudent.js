import Student from './Student.js';

export default class UndergraduateStudent extends Student {
    constructor(studentId, name, age) {
      super(studentId, name, age);
    }
  
    calculateGPA() {
      if (this.courses.length === 0) return 0;
      
      let totalWeightedGPA = 0;
      let totalCredits = 0;
  
      this.courses.forEach(grade => {
        const gpaPoint = this.scoreToGPA(grade.score);
        totalWeightedGPA += gpaPoint * grade.course.credits;
        totalCredits += grade.course.credits;
      });
  
      return totalCredits > 0 ? totalWeightedGPA / totalCredits : 0;
    }
  
    scoreToGPA(score) {
      if (score >= 90) return 4.0;
      if (score >= 80) return 3.0;
      if (score >= 70) return 2.0;
      if (score >= 60) return 1.0;
      return 0.0;
    }
  
    display() {
      console.log(`\n--- Undergraduate Student Information ---`);
      console.log(`ID: ${this._studentId}`);
      console.log(`Name: ${this._name}`);
      console.log(`Age: ${this._age}`);
      
      if (this.courses.length > 0) {
        console.log(`\nCourses:`);
        this.courses.forEach(grade => {
          console.log(`  ${grade.course.courseName} (${grade.course.courseCode}): ${grade.score} [GPA: ${this.scoreToGPA(grade.score).toFixed(1)}]`);
        });
        console.log(`Overall GPA: ${this.calculateGPA().toFixed(2)}`);
      }
    }
  }
  