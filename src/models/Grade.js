export default class Grade {
    constructor(course, score) {
      this.course = course;
      this.score = score;
    }
  
    getLetterGrade() {
      if (this.score >= 90) return 'A';
      if (this.score >= 80) return 'B';
      if (this.score >= 70) return 'C';
      if (this.score >= 60) return 'D';
      return 'F';
    }
  
    toString() {
      return `${this.course.courseName}: ${this.score} (${this.getLetterGrade()})`;
    }
  }