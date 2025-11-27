export default class Course {
    constructor(courseCode, courseName, credits) {
      this.courseCode = courseCode;
      this.courseName = courseName;
      this.credits = credits;
    }
  
    toString() {
      return `${this.courseName} (${this.courseCode}) - ${this.credits} credits`;
    }
  }