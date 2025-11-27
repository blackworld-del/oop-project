export default class SortUtil {
    static byName(students) {
      return students.sort((a, b) => a.name.localeCompare(b.name));
    }
  
    static byId(students) {
      return students.sort((a, b) => a.studentId.localeCompare(b.studentId));
    }
  
    static byGPA(students) {
      return students.sort((a, b) => b.calculateGPA() - a.calculateGPA());
    }
  }