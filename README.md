# Student Grade Management System

A comprehensive console-based application for managing student records, grades, and academic statistics. Built with Object-Oriented Programming principles and following the MVC (Model-View-Controller) architecture pattern.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Class Hierarchy](#class-hierarchy)
- [Technologies](#technologies)
- [Examples](#examples)
- [Data Persistence](#data-persistence)
- [Future Enhancements](#future-enhancements)

## 🎯 Overview

The Student Grade Management System is a Node.js application designed to manage student academic records efficiently. It supports both undergraduate and graduate students with different GPA calculation methods, provides comprehensive search and sorting capabilities, and generates statistical reports.

### Key Highlights

- **Object-Oriented Design**: Implements inheritance, polymorphism, and encapsulation
- **MVC Architecture**: Clean separation of concerns
- **Interactive Console Interface**: User-friendly menu-driven system
- **Data Persistence**: Automatic save/load functionality using JSON
- **Flexible Grading System**: Supports multiple courses with credit-based GPA calculation

## ✨ Features

### Student Management
- ✅ Add new undergraduate or graduate students
- ✅ View all students with detailed information
- ✅ Search students by ID or name
- ✅ Automatic sample data generation

### Grade Management
- ✅ Add course grades to students
- ✅ Support for predefined and custom courses
- ✅ Automatic GPA calculation based on student type
- ✅ Different GPA scales for undergraduate and graduate students

### Data Analysis
- ✅ Sort students by name, ID, or GPA
- ✅ View comprehensive class statistics
- ✅ Honor roll generation with customizable GPA threshold
- ✅ Display top and lowest performing students

### Data Persistence
- ✅ Automatic data saving to JSON file
- ✅ Data loading on application startup
- ✅ Seamless data recovery

## 🏗️ Architecture

### Design Patterns

#### 1. MVC (Model-View-Controller) Pattern
- **Models**: `Student`, `UndergraduateStudent`, `GraduateStudent`, `Course`, `Grade`
- **Views**: Console output and user interface (`Application` class)
- **Controllers**: `GradeManagementSystem` service layer

#### 2. Factory Pattern
- `SampleDataFactory`: Creates sample student data for testing and demonstration

#### 3. Utility Pattern
- `SortUtil`: Static methods for sorting operations
- `StatisticsUtil`: Static methods for statistical calculations

### Object-Oriented Principles

1. **Inheritance**: `UndergraduateStudent` and `GraduateStudent` extend `Student`
2. **Polymorphism**: Different GPA calculation methods for different student types
3. **Encapsulation**: Private properties with getters/setters
4. **Abstraction**: `Student` is an abstract base class

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup Steps

1. **Clone or download the project**
   ```bash
   cd "oop final project"
   ```

2. **Verify Node.js installation**
   ```bash
   node --version
   ```

3. **Run the application**
   ```bash
   node src/index.js
   ```

No additional dependencies are required! The project uses only Node.js built-in modules.

## 🚀 Usage

### Starting the Application

```bash
node src/index.js
```

Upon startup, the application will:
1. Display a welcome message
2. Attempt to load existing data from `students_data.json`
3. If no data exists, create sample students automatically
4. Display the main menu

### Main Menu Options

```
========================================
           MAIN MENU
========================================
1. View All Students
2. Search Student by ID
3. Search Student by Name
4. Sort Students
5. View Statistics
6. View Honor Roll
7. Add New Student
8. Add Grade to Student
9. Save Data
0. Exit
========================================
```

### Detailed Feature Usage

#### 1. View All Students
Displays comprehensive information for all students including:
- Student ID, name, and age
- All enrolled courses with grades
- Current GPA

#### 2. Search Student by ID
Enter a student ID (e.g., `U001`, `G002`) to find and display student details.

#### 3. Search Student by Name
Enter the full name of a student (case-insensitive) to find their record.

#### 4. Sort Students
Choose from three sorting options:
- **Sort by Name**: Alphabetical order
- **Sort by ID**: By student ID
- **Sort by GPA**: Highest to lowest GPA

#### 5. View Statistics
Displays class-wide statistics:
- Total number of students
- Average GPA
- Highest and lowest GPAs
- Top and lowest performing students

#### 6. View Honor Roll
Enter a GPA threshold (default: 3.5) to view all students meeting the criteria, sorted by GPA.

#### 7. Add New Student
Interactive form to add a new student:
- Enter Student ID (must be unique)
- Enter Student Name
- Enter Student Age
- Choose student type (Undergraduate or Graduate)

#### 8. Add Grade to Student
Add a course grade to an existing student:
- Enter Student ID
- Choose from predefined courses or create a custom course
- Enter score (0-100)

#### 9. Save Data
Manually save all data to `students_data.json`.

#### 0. Exit
Saves data automatically and exits the application.

## 📁 Project Structure

```
oop final project/
│
├── src/
│   ├── index.js                    # Main application entry point
│   │
│   ├── models/                     # Data models
│   │   ├── Student.js              # Abstract base class
│   │   ├── UndergraduateStudent.js # Undergraduate student implementation
│   │   ├── GraduateStudent.js     # Graduate student implementation
│   │   ├── Course.js               # Course model
│   │   └── Grade.js                # Grade model
│   │
│   ├── services/                   # Business logic layer
│   │   ├── GradeManagementSystem.js # Main service class
│   │   └── FileService.js          # File I/O operations
│   │
│   ├── utils/                      # Utility classes
│   │   ├── SortUtil.js             # Sorting utilities
│   │   └── StatisticsUtil.js       # Statistical calculations
│   │
│   └── data/                       # Data factories
│       └── SampleDataFactory.js    # Sample data generator
│
├── students_data.json              # Data persistence file (auto-generated)
├── package.json                    # Project configuration
└── README.md                       # This file
```

## 🔷 Class Hierarchy

### Student Class Hierarchy

```
Student (Abstract)
├── UndergraduateStudent
└── GraduateStudent
```

### Key Classes

#### Student (Abstract Base Class)
- **Properties**: `studentId`, `name`, `age`, `grades[]`, `courses[]`
- **Methods**: 
  - `calculateGPA()`: Abstract GPA calculation
  - `addCourseGrade(grade)`: Add a course grade
  - `display()`: Display student information
  - `toJSON()`: Serialize for persistence

#### UndergraduateStudent
- **GPA Scale**:
  - 90-100: 4.0
  - 80-89: 3.0
  - 70-79: 2.0
  - 60-69: 1.0
  - Below 60: 0.0

#### GraduateStudent
- **GPA Scale** (Stricter):
  - 95-100: 4.0
  - 90-94: 3.5
  - 85-89: 3.0
  - 80-84: 2.5
  - Below 80: 0.0

#### Course
- **Properties**: `courseCode`, `courseName`, `credits`
- Represents a course with credit hours

#### Grade
- **Properties**: `course`, `score`
- Links a course to a student's score
- Methods: `getLetterGrade()`, `toString()`

#### GradeManagementSystem
- **Responsibilities**:
  - Student CRUD operations
  - Search functionality
  - Sorting operations
  - Statistics generation
  - Data persistence coordination

## 💻 Technologies

- **Language**: JavaScript (ES6+)
- **Runtime**: Node.js
- **Modules**: ES6 Modules
- **File System**: Node.js `fs` module
- **I/O**: Node.js `readline` module
- **Data Format**: JSON

## 📝 Examples

### Example 1: Adding a New Student

```
--- Add New Student ---
Enter Student ID: U003
Enter Student Name: John Doe
Enter Student Age: 21

Student Type:
1. Undergraduate
2. Graduate
Choose type (1-2): 1

✓ Student John Doe (U003) added successfully!
```

### Example 2: Adding a Grade

```
--- Add Grade to Student ---
Enter Student ID: U003
Current courses available:
1. CS101 - Introduction to Programming (3 credits)
...
Choose course (1-7): 1
Enter Score (0-100): 92

✓ Grade added successfully!
  Introduction to Programming: 92
  Student GPA: 4.00
```

### Example 3: Viewing Statistics

```
CLASS STATISTICS
Total Students: 7
Average GPA: 3.45
Highest GPA: 3.95
Lowest GPA: 2.65
Top Student: Diana Prince (U001)
Lowest Student: Ethan Hunt (U002)
```

### Example 4: Honor Roll

```
Enter GPA threshold (default 3.5): 3.5

HONOR ROLL (GPA >= 3.5)
1. Diana Prince (U001) - GPA: 3.95
2. Fiona Clark (G001) - GPA: 3.90
3. Alice Johnson (S001) - GPA: 3.75
```

## 💾 Data Persistence

### File Format
Data is stored in `students_data.json` in the following format:

```json
[
  {
    "studentId": "U001",
    "name": "Diana Prince",
    "age": 20,
    "studentType": "UndergraduateStudent",
    "grades": [],
    "courses": [
      {
        "courseCode": "CS101",
        "courseName": "Introduction to Programming",
        "credits": 3,
        "score": 95
      }
    ]
  }
]
```

### Automatic Saving
- Data is automatically saved when exiting the application
- Manual save option available in the menu
- Data is loaded automatically on startup

## 🔮 Future Enhancements

Potential improvements for future versions:

- [ ] Delete student functionality
- [ ] Edit student information
- [ ] Remove/update grades
- [ ] Export reports to PDF/CSV
- [ ] Advanced filtering options
- [ ] Course management system
- [ ] Academic year/semester tracking
- [ ] Grade history and trends
- [ ] Email notifications
- [ ] Web-based interface
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication and authorization
- [ ] Multi-user support with role-based access

## 📄 License

This project is created for educational purposes as part of an Object-Oriented Programming course.

## 👤 Author

Developed as part of the OOP Final Project.

---

## 🎓 Learning Objectives Demonstrated

This project demonstrates:

1. **Object-Oriented Programming**
   - Classes and objects
   - Inheritance and polymorphism
   - Encapsulation with getters/setters
   - Abstract classes

2. **Design Patterns**
   - MVC Architecture
   - Factory Pattern
   - Utility Pattern

3. **Software Engineering Practices**
   - Code organization and modularity
   - Separation of concerns
   - Error handling
   - Data persistence

4. **JavaScript ES6+ Features**
   - ES6 Modules
   - Classes and inheritance
   - Arrow functions
   - Template literals
   - Async/await

---

**Note**: This is a console-based application. For a graphical user interface, consider integrating with web technologies or desktop frameworks.

