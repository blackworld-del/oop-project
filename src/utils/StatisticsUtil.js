export default class StatisticsUtil {
    static calculateClassStats(students) {
      if (students.length === 0) {
        return null;
      }
  
      const gpas = students.map(s => s.calculateGPA()).filter(gpa => gpa > 0);
      
      if (gpas.length === 0) {
        return null;
      }
  
      const avgGPA = gpas.reduce((sum, gpa) => sum + gpa, 0) / gpas.length;
      const maxGPA = Math.max(...gpas);
      const minGPA = Math.min(...gpas);
  
      const topStudent = students.find(s => s.calculateGPA() === maxGPA);
      const lowestStudent = students.find(s => s.calculateGPA() === minGPA);
  
      return {
        totalStudents: students.length,
        avgGPA,
        maxGPA,
        minGPA,
        topStudent,
        lowestStudent
      };
    }
  
    static displayStats(stats) {
      if (!stats) {
        console.log("\nNo statistics available.");
        return;
      }
  
      console.log("\nCLASS STATISTICS");
      console.log(`Total Students: ${stats.totalStudents}`);
      console.log(`Average GPA: ${stats.avgGPA.toFixed(2)}`);
      console.log(`Highest GPA: ${stats.maxGPA.toFixed(2)}`);
      console.log(`Lowest GPA: ${stats.minGPA.toFixed(2)}`);
  
      if (stats.topStudent) {
        console.log(`Top Student: ${stats.topStudent.name} (${stats.topStudent.studentId})`);
      }
      if (stats.lowestStudent) {
        console.log(`Lowest Student: ${stats.lowestStudent.name} (${stats.lowestStudent.studentId})`);
      }
    }
  
    static getHonorRoll(students, threshold = 3.5) {
      return students
        .filter(s => s.calculateGPA() >= threshold)
        .sort((a, b) => b.calculateGPA() - a.calculateGPA());
    }
  
    static displayHonorRoll(students, threshold = 3.5) {
      console.log(`\nHONOR ROLL (GPA >= ${threshold})`);
      const honorStudents = this.getHonorRoll(students, threshold);
      
      if (honorStudents.length === 0) {
        console.log("No students meet the honor roll criteria.");
        return;
      }
  
      honorStudents.forEach((student, index) => {
        console.log(`${index + 1}. ${student.name} (${student.studentId}) - GPA: ${student.calculateGPA().toFixed(2)}`);
      });
    }
  }
  