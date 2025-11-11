let students = [];
let editIndex = null;

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const gradeInput = document.getElementById("grade");
const studentList = document.getElementById("studentList");
const submitBtn = document.getElementById("submitBtn");

// Add / Update student
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const student = {
    name: nameInput.value,
    age: ageInput.value,
    grade: gradeInput.value
  };

  if (editIndex === null) {
    students.push(student);

  } else {
    students[editIndex] = student;
    editIndex = null;
    submitBtn.textContent = "Add Student";
  }

  form.reset();
  displayStudents();
});

// Display student
function displayStudents() {
  studentList.innerHTML = "";

  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.grade}</td>
        <td>
          <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
          <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
    studentList.innerHTML += row;
  });
}

// Edit student
function editStudent(index) {
  const student = students[index];
  nameInput.value = student.name;
  ageInput.value = student.age;
  gradeInput.value = student.grade;

  editIndex = index;
  submitBtn.textContent = "Update Student";
}

// Delete student
function deleteStudent(index) {
  students.splice(index, 1);
  displayStudents();
}
