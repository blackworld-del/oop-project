import GradeManagementSystem from './services/GradeManagementSystem.js';
import SampleDataFactory from './data/SampleDataFactory.js';

class Application {
    constructor() {
      this.system = new GradeManagementSystem();
    }
  
    initialize() {
      console.log("  STUDENT GRADE MANAGEMENT SYSTEM");
      console.log("  Tier 5 Implementation (MVC Architecture)");
  
      this.system.loadData();
  
      if (this.system.students.length === 0) {
        console.log("\nCreating sample data...\n");
        const sampleStudents = SampleDataFactory.createSampleStudents();
        sampleStudents.forEach(student => this.system.addStudent(student));
        console.log(`✓ Created ${this.system.students.length} sample students`);
      }
    }
  
    run() {

      this.system.displayAllStudents();
      this.demonstrateSearch();
      this.demonstrateSorting();
      this.system.displayStatistics();
      this.system.displayHonorRoll(3.5);
      this.system.saveData();
      console.log("Demo Complete!");
    }
  
    demonstrateSearch() {
      console.log("\n SEARCH DEMO ");
      
      // Search by ID
      console.log("\nSearching by ID: U001");
      const foundStudentById = this.system.findStudentById("U001");
      if (foundStudentById) {
        console.log("Found student:");
        foundStudentById.display();
      } else {
        console.log("Student not found");
      }

      // Search by name
      console.log("\nSearching by name: Diana Prince");
      const foundStudentByName = this.system.findStudentByName("Diana Prince");
      if (foundStudentByName) {
        console.log("Found student:");
        foundStudentByName.display();
      } else {
        console.log("Student not found");
      }

      // Search by name (not found case)
      console.log("\nSearching by name: John Doe");
      const notFound = this.system.findStudentByName("John Doe");
      if (notFound) {
        console.log("Found student:");
        notFound.display();
      } else {
        console.log("Student not found");
      }
    }
  
    demonstrateSorting() {
      console.log("\n SORTING DEMOS ");
      
      this.system.sortByName();
      console.log("\nStudents sorted by name:");
      this.system.students.forEach(s => console.log(`  ${s.name} (${s.studentId})`));
  
      this.system.sortByGPA();
      console.log("\nStudents sorted by GPA:");
      this.system.students.forEach(s => {
        const gpa = s.calculateGPA();
        if (gpa > 0) {
          console.log(`  ${s.name} (${s.studentId}) - GPA: ${gpa.toFixed(2)}`);
        }
      });
    }
  }
  
  function main() {
    const app = new Application();
    app.initialize();
    app.run();
  }
  
  main();