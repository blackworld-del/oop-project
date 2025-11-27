import readline from 'readline';
import GradeManagementSystem from './services/GradeManagementSystem.js';
import SampleDataFactory from './data/SampleDataFactory.js';
import UndergraduateStudent from './models/UndergraduateStudent.js';
import GraduateStudent from './models/GraduateStudent.js';
import Course from './models/Course.js';
import Grade from './models/Grade.js';

class Application {
    constructor() {
      this.system = new GradeManagementSystem();
      this.rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });
    }
  
    initialize() {
      console.log("\n========================================");
      console.log("  STUDENT GRADE MANAGEMENT SYSTEM");
      console.log("  Tier 5 Implementation (MVC Architecture)");
      console.log("========================================\n");
  
      this.system.loadData();
  
      if (this.system.students.length === 0) {
        console.log("Creating sample data...");
        const sampleStudents = SampleDataFactory.createSampleStudents();
        sampleStudents.forEach(student => this.system.addStudent(student));
        console.log(`✓ Created ${this.system.students.length} sample students\n`);
      }
    }

    displayMenu() {
      console.log("\n========================================");
      console.log("           MAIN MENU");
      console.log("========================================");
      console.log("1. View All Students");
      console.log("2. Search Student by ID");
      console.log("3. Search Student by Name");
      console.log("4. Sort Students");
      console.log("5. View Statistics");
      console.log("6. View Honor Roll");
      console.log("7. Add New Student");
      console.log("8. Add Grade to Student");
      console.log("9. Save Data");
      console.log("0. Exit");
      console.log("========================================\n");
    }

    async getUserInput(prompt) {
      return new Promise((resolve) => {
        this.rl.question(prompt, (answer) => {
          resolve(answer.trim());
        });
      });
    }

    async handleMenuChoice(choice) {
      switch(choice) {
        case '1':
          await this.viewAllStudents();
          break;
        case '2':
          await this.searchById();
          break;
        case '3':
          await this.searchByName();
          break;
        case '4':
          await this.sortStudents();
          break;
        case '5':
          this.system.displayStatistics();
          break;
        case '6':
          await this.viewHonorRoll();
          break;
        case '7':
          await this.addNewStudent();
          break;
        case '8':
          await this.addGradeToStudent();
          break;
        case '9':
          this.system.saveData();
          break;
        case '0':
          console.log("\nSaving data before exit...");
          this.system.saveData();
          console.log("Thank you for using the system. Goodbye!");
          this.rl.close();
          process.exit(0);
          break;
        default:
          console.log("\nInvalid choice. Please try again.");
      }
    }

    async viewAllStudents() {
      if (this.system.students.length === 0) {
        console.log("\nNo students found in the system.");
        return;
      }
      this.system.displayAllStudents();
    }

    async searchById() {
      const studentId = await this.getUserInput("Enter Student ID: ");
      const student = this.system.findStudentById(studentId);
      if (student) {
        console.log("\n✓ Student found:");
        student.display();
      } else {
        console.log("\n✗ Student not found with ID: " + studentId);
      }
    }

    async searchByName() {
      const name = await this.getUserInput("Enter Student Name: ");
      const student = this.system.findStudentByName(name);
      if (student) {
        console.log("\n✓ Student found:");
        student.display();
      } else {
        console.log("\n✗ Student not found with name: " + name);
      }
    }

    async sortStudents() {
      console.log("\n--- Sort Options ---");
      console.log("1. Sort by Name");
      console.log("2. Sort by ID");
      console.log("3. Sort by GPA");
      const sortChoice = await this.getUserInput("Choose sort option (1-3): ");
      
      switch(sortChoice) {
        case '1':
          this.system.sortByName();
          console.log("\nStudents sorted by name:");
          this.system.students.forEach(s => console.log(`  ${s.name} (${s.studentId})`));
          break;
        case '2':
          this.system.sortById();
          console.log("\nStudents sorted by ID:");
          this.system.students.forEach(s => console.log(`  ${s.studentId} - ${s.name}`));
          break;
        case '3':
          this.system.sortByGPA();
          console.log("\nStudents sorted by GPA (highest to lowest):");
          this.system.students.forEach(s => {
            const gpa = s.calculateGPA();
            if (gpa > 0) {
              console.log(`  ${s.name} (${s.studentId}) - GPA: ${gpa.toFixed(2)}`);
            } else {
              console.log(`  ${s.name} (${s.studentId}) - No GPA calculated`);
            }
          });
          break;
        default:
          console.log("\nInvalid sort option.");
      }
    }

    async viewHonorRoll() {
      const threshold = await this.getUserInput("Enter GPA threshold (default 3.5): ");
      const thresholdValue = threshold ? parseFloat(threshold) : 3.5;
      if (isNaN(thresholdValue)) {
        console.log("\nInvalid threshold. Using default 3.5");
        this.system.displayHonorRoll(3.5);
      } else {
        this.system.displayHonorRoll(thresholdValue);
      }
    }

    async addNewStudent() {
      console.log("\n--- Add New Student ---");
      const studentId = await this.getUserInput("Enter Student ID: ");
      
      if (this.system.findStudentById(studentId)) {
        console.log("\n✗ Student with this ID already exists!");
        return;
      }

      const name = await this.getUserInput("Enter Student Name: ");
      const ageStr = await this.getUserInput("Enter Student Age: ");
      const age = parseInt(ageStr);
      
      if (isNaN(age) || age < 0) {
        console.log("\n✗ Invalid age!");
        return;
      }

      console.log("\nStudent Type:");
      console.log("1. Undergraduate");
      console.log("2. Graduate");
      const typeChoice = await this.getUserInput("Choose type (1-2): ");

      let student;
      if (typeChoice === '1') {
        student = new UndergraduateStudent(studentId, name, age);
      } else if (typeChoice === '2') {
        student = new GraduateStudent(studentId, name, age);
      } else {
        console.log("\n✗ Invalid student type!");
        return;
      }

      this.system.addStudent(student);
      console.log(`\n✓ Student ${name} (${studentId}) added successfully!`);
    }

    async addGradeToStudent() {
      if (this.system.students.length === 0) {
        console.log("\nNo students in the system. Please add students first.");
        return;
      }

      console.log("\n--- Add Grade to Student ---");
      const studentId = await this.getUserInput("Enter Student ID: ");
      const student = this.system.findStudentById(studentId);
      
      if (!student) {
        console.log("\n✗ Student not found!");
        return;
      }

      console.log("\nCurrent courses available:");
      console.log("1. CS101 - Introduction to Programming (3 credits)");
      console.log("2. MATH201 - Calculus I (4 credits)");
      console.log("3. ENG102 - English Composition (3 credits)");
      console.log("4. PHYS150 - Physics I (4 credits)");
      console.log("5. CS502 - Advanced Algorithms (3 credits)");
      console.log("6. CS601 - Machine Learning (4 credits)");
      console.log("7. Custom Course");
      
      const courseChoice = await this.getUserInput("Choose course (1-7): ");
      let course;
      
      switch(courseChoice) {
        case '1':
          course = new Course("CS101", "Introduction to Programming", 3);
          break;
        case '2':
          course = new Course("MATH201", "Calculus I", 4);
          break;
        case '3':
          course = new Course("ENG102", "English Composition", 3);
          break;
        case '4':
          course = new Course("PHYS150", "Physics I", 4);
          break;
        case '5':
          course = new Course("CS502", "Advanced Algorithms", 3);
          break;
        case '6':
          course = new Course("CS601", "Machine Learning", 4);
          break;
        case '7':
          const courseCode = await this.getUserInput("Enter Course Code: ");
          const courseName = await this.getUserInput("Enter Course Name: ");
          const creditsStr = await this.getUserInput("Enter Credits: ");
          const credits = parseInt(creditsStr);
          if (isNaN(credits) || credits <= 0) {
            console.log("\n✗ Invalid credits!");
            return;
          }
          course = new Course(courseCode, courseName, credits);
          break;
        default:
          console.log("\n✗ Invalid course choice!");
          return;
      }

      const scoreStr = await this.getUserInput("Enter Score (0-100): ");
      const score = parseFloat(scoreStr);
      
      if (isNaN(score) || score < 0 || score > 100) {
        console.log("\n✗ Invalid score! Must be between 0 and 100.");
        return;
      }

      const grade = new Grade(course, score);
      student.addCourseGrade(grade);
      console.log(`\n✓ Grade added successfully!`);
      console.log(`  ${course.courseName}: ${score}`);
      console.log(`  Student GPA: ${student.calculateGPA().toFixed(2)}`);
    }

    async run() {
      while (true) {
        this.displayMenu();
        const choice = await this.getUserInput("Enter your choice: ");
        await this.handleMenuChoice(choice);
        
        if (choice !== '0') {
          await this.getUserInput("\nPress Enter to continue...");
        }
      }
    }
  }
  
  function main() {
    const app = new Application();
    app.initialize();
    app.run();
  }
  
  main();