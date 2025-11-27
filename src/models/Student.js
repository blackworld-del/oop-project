export default class Student {
    constructor(studentId, name, age) {
      if (new.target === Student) {
        throw new Error("Student is an abstract class and cannot be instantiated directly");
      }
      this._studentId = studentId;
      this._name = name;
      this._age = age;
      this.grades = [];
      this.courses = [];
    }

    get studentId() {
      return this._studentId;
    }

    get name() {
      return this._name;
    }

    get age() {
      return this._age;
    }

    set studentId(value) {
      this._studentId = value;
    }

    set name(value) {
      this._name = value;
    }

    set age(value) {
      if (value < 0) {
        throw new Error("Age cannot be negative");
      }
      this._age = value;
    }
  
    addGrade(score) {
      this.grades.push(score);
    }
  
    calculateAverage() {
      if (this.grades.length === 0) return 0;
      const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
      return sum / this.grades.length;
    }
  
    addCourseGrade(grade) {
      this.courses.push(grade);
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
        console.log(`\n--- Student Information ---`);
        console.log(`ID: ${this._studentId}`);
        console.log(`Name: ${this._name}`);
        console.log(`Age: ${this._age}`);
        
        if (this.grades.length > 0) {
          console.log(`Grades: ${this.grades.join(', ')}`);
          console.log(`Average: ${this.calculateAverage().toFixed(2)}`);
        }
        
        if (this.courses.length > 0) {
          console.log(`\nCourses:`);
          this.courses.forEach(grade => {
            console.log(`  ${grade.course.courseName} (${grade.course.courseCode}): ${grade.score} [GPA: ${this.scoreToGPA(grade.score).toFixed(1)}]`);
          });
          console.log(`GPA: ${this.calculateGPA().toFixed(2)}`);
        }
      }
      
    toJSON() {
      return {
        studentId: this._studentId,
        name: this._name,
        age: this._age,
        studentType: this.constructor.name,
        grades: this.grades,
        courses: this.courses.map(grade => ({
          courseCode: grade.course.courseCode,
          courseName: grade.course.courseName,
          credits: grade.course.credits,
          score: grade.score
        }))
      };
    }
  }