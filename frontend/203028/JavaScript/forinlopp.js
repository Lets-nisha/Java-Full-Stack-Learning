let student = {
  name: "nisha",
  age: 19,
  status: "Java Full-Stack Devloper",
};

function studentData() {
  let result = "";
  for (let chit in student) {
    console.log(student);
    result += chit + ": " + student[chit] + "\n";
  }
  return result;
}

console.log(studentData());
