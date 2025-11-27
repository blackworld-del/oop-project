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

  // Setup and welcome message
  initialize() {
    this.showWelcomeMessage();
    this.loadOrCreateSampleData();
  }

  showWelcomeMessage() {
    console.log("\n========================================");
    console.log("  STUDENT GRADE MANAGEMENT SYSTEM");
    console.log("========================================\n");
  }

  loadOrCreateSampleData() {
    this.system.loadData();

    if (this.system.students.length === 0) {
      console.log("Creating sample data...");
      const sampleStudents = SampleDataFactory.createSampleStudents();
      
      sampleStudents.forEach(student => {
        this.system.addStudent(student);
      });
      
      console.log(`✓ Created ${this.system.students.length} sample students\n`);
    }
  }

  // Main menu display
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

  // Helper to get user input
  async getUserInput(prompt) {
    return new Promise((resolve) => {
      this.rl.question(prompt, (answer) => {
        resolve(answer.trim());
      });
    });
  }

  // Route user's menu choice to the right function
  async handleMenuChoice(choice) {
    const menuActions = {
      '1': () => this.viewAllStudents(),
      '2': () => this.searchById(),
      '3': () => this.searchByName(),
      '4': () => this.sortStudents(),
      '5': () => this.system.displayStatistics(),
      '6': () => this.viewHonorRoll(),
      '7': () => this.addNewStudent(),
      '8': () => this.addGradeToStudent(),
      '9': () => this.system.saveData(),
      '0': () => this.exitApplication()
    };

    const action = menuActions[choice];
    
    if (action) {
      await action();
    } else {
      console.log("\nInvalid choice. Please try again.");
    }
  }

  exitApplication() {
    console.log("\nSaving data before exit...");
    this.system.saveData();
    console.log("Thank you for using the system. Goodbye!");
    this.rl.close();
    process.exit(0);
  }

  // View all students in the system
  async viewAllStudents() {
    if (this.system.students.length === 0) {
      console.log("\nNo students found in the system.");
      return;
    }
    
    this.system.displayAllStudents();
  }

  // Search for a student by their ID
  async searchById() {
    const studentId = await this.getUserInput("Enter Student ID: ");
    const student = this.system.findStudentById(studentId);
    
    if (student) {
      console.log("\n✓ Student found:");
      student.display();
    } else {
      console.log(`\n✗ Student not found with ID: ${studentId}`);
    }
  }

  // Search for a student by their name
  async searchByName() {
    const name = await this.getUserInput("Enter Student Name: ");
    const student = this.system.findStudentByName(name);
    
    if (student) {
      console.log("\n✓ Student found:");
      student.display();
    } else {
      console.log(`\n✗ Student not found with name: ${name}`);
    }
  }

  // Sort students by different criteria
  async sortStudents() {
    console.log("\n--- Sort Options ---");
    console.log("1. Sort by Name");
    console.log("2. Sort by ID");
    console.log("3. Sort by GPA");
    
    const sortChoice = await this.getUserInput("Choose sort option (1-3): ");
    
    const sortOptions = {
      '1': () => this.sortByName(),
      '2': () => this.sortById(),
      '3': () => this.sortByGPA()
    };

    const sortAction = sortOptions[sortChoice];
    
    if (sortAction) {
      sortAction();
    } else {
      console.log("\nInvalid sort option.");
    }
  }

  sortByName() {
    this.system.sortByName();
    console.log("\nStudents sorted by name:");
    this.system.students.forEach(student => {
      console.log(`  ${student.name} (${student.studentId})`);
    });
  }

  sortById() {
    this.system.sortById();
    console.log("\nStudents sorted by ID:");
    this.system.students.forEach(student => {
      console.log(`  ${student.studentId} - ${student.name}`);
    });
  }

  sortByGPA() {
    this.system.sortByGPA();
    console.log("\nStudents sorted by GPA (highest to lowest):");
    
    this.system.students.forEach(student => {
      const gpa = student.calculateGPA();
      const gpaDisplay = gpa > 0 
        ? `GPA: ${gpa.toFixed(2)}` 
        : "No GPA calculated";
      
      console.log(`  ${student.name} (${student.studentId}) - ${gpaDisplay}`);
    });
  }

  // Display honor roll students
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

  // Add a new student to the system
  async addNewStudent() {
    console.log("\n--- Add New Student ---");
    
    const studentId = await this.getUserInput("Enter Student ID: ");
    
    // Check if student already exists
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

    // Choose student type
    const student = await this.chooseStudentType(studentId, name, age);
    
    if (student) {
      this.system.addStudent(student);
      console.log(`\n✓ Student ${name} (${studentId}) added successfully!`);
    }
  }

  async chooseStudentType(studentId, name, age) {
    console.log("\nStudent Type:");
    console.log("1. Undergraduate");
    console.log("2. Graduate");
    
    const typeChoice = await this.getUserInput("Choose type (1-2): ");

    if (typeChoice === '1') {
      return new UndergraduateStudent(studentId, name, age);
    } else if (typeChoice === '2') {
      return new GraduateStudent(studentId, name, age);
    } else {
      console.log("\n✗ Invalid student type!");
      return null;
    }
  }

  // Add a grade to an existing student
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

    const course = await this.selectCourse();
    if (!course) return;

    const score = await this.getValidScore();
    if (score === null) return;

    // Add the grade and show confirmation
    const grade = new Grade(course, score);
    student.addCourseGrade(grade);
    
    console.log(`\n✓ Grade added successfully!`);
    console.log(`  ${course.courseName}: ${score}`);
    console.log(`  Student GPA: ${student.calculateGPA().toFixed(2)}`);
  }

  async selectCourse() {
    console.log("\nCurrent courses available:");
    console.log("1. CS101 - Introduction to Programming (3 credits)");
    console.log("2. MATH201 - Calculus I (4 credits)");
    console.log("3. ENG102 - English Composition (3 credits)");
    console.log("4. PHYS150 - Physics I (4 credits)");
    console.log("5. CS502 - Advanced Algorithms (3 credits)");
    console.log("6. CS601 - Machine Learning (4 credits)");
    console.log("7. Custom Course");
    
    const courseChoice = await this.getUserInput("Choose course (1-7): ");
    
    const predefinedCourses = {
      '1': new Course("CS101", "Introduction to Programming", 3),
      '2': new Course("MATH201", "Calculus I", 4),
      '3': new Course("ENG102", "English Composition", 3),
      '4': new Course("PHYS150", "Physics I", 4),
      '5': new Course("CS502", "Advanced Algorithms", 3),
      '6': new Course("CS601", "Machine Learning", 4)
    };

    if (predefinedCourses[courseChoice]) {
      return predefinedCourses[courseChoice];
    } else if (courseChoice === '7') {
      return await this.createCustomCourse();
    } else {
      console.log("\n✗ Invalid course choice!");
      return null;
    }
  }

  async createCustomCourse() {
    const courseCode = await this.getUserInput("Enter Course Code: ");
    const courseName = await this.getUserInput("Enter Course Name: ");
    const creditsStr = await this.getUserInput("Enter Credits: ");
    const credits = parseInt(creditsStr);
    
    if (isNaN(credits) || credits <= 0) {
      console.log("\n✗ Invalid credits!");
      return null;
    }
    
    return new Course(courseCode, courseName, credits);
  }

  async getValidScore() {
    const scoreStr = await this.getUserInput("Enter Score (0-100): ");
    const score = parseFloat(scoreStr);
    
    if (isNaN(score) || score < 0 || score > 100) {
      console.log("\n✗ Invalid score! Must be between 0 and 100.");
      return null;
    }
    
    return score;
  }

  // Main application loop
  async run() {
    while (true) {
      this.displayMenu();
      const choice = await this.getUserInput("Enter your choice: ");
      await this.handleMenuChoice(choice);
      
      // Pause before showing menu again (except on exit)
      if (choice !== '0') {
        await this.getUserInput("\nPress Enter to continue...");
      }
    }
  }
}

// Start the application
function main() {
  const app = new Application();
  app.initialize();
  app.run();
}

main();