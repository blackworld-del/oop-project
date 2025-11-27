import FileService from './FileService.js';
import SortUtil from '../utils/SortUtil.js';
import StatisticsUtil from '../utils/StatisticsUtil.js';

export default class GradeManagementSystem {
    constructor() {
      this.students = [];
      this.fileService = new FileService();
    }
  
    addStudent(student) {
      this.students.push(student);
    }
  
    findStudentById(studentId) {
      return this.students.find(s => s.studentId === studentId);
    }

    findStudentByName(name) {
      return this.students.find(s => s.name.toLowerCase() === name.toLowerCase());
    }
  
    displayAllStudents() {
      console.log(`\nALL STUDENTS (${this.students.length})`);
      this.students.forEach(student => student.display());
    }
  
    loadData() {
      const data = this.fileService.load();
      this.students = data.map(studentData => FileService.reconstructStudent(studentData));
    }
  
    saveData() {
      this.fileService.save(this.students);
    }
  
    sortByName() {
      SortUtil.byName(this.students);
      console.log("\n✓ Students sorted by name");
    }
  
    sortById() {
      SortUtil.byId(this.students);
      console.log("\n✓ Students sorted by ID");
    }
  
    sortByGPA() {
      SortUtil.byGPA(this.students);
      console.log("\n✓ Students sorted by GPA (highest to lowest)");
    }
  
    displayStatistics() {
      const stats = StatisticsUtil.calculateClassStats(this.students);
      StatisticsUtil.displayStats(stats);
    }
  
    displayHonorRoll(threshold = 3.5) {
      StatisticsUtil.displayHonorRoll(this.students, threshold);
    }
  }