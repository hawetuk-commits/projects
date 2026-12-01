/* =====================================================
   FULL STUDENT INFORMATION SYSTEM

   Vanilla JavaScript
   LocalStorage
   CRUD
   Search
   Filtering
   Academic Analytics
   Registration
   Attendance
   Results
   Fees
   Library
   Reports
===================================================== */

/* =====================================================
   STORAGE KEYS
===================================================== */

const STORAGE = {
  students: "sis_students",

  courses: "sis_courses",

  registrations: "sis_registrations",

  attendance: "sis_attendance",

  results: "sis_results",

  fees: "sis_fees",

  library: "sis_library",
};

/* =====================================================
   LOAD DATA
===================================================== */

let students = loadData(STORAGE.students, []);

let courses = loadData(STORAGE.courses, []);

let registrations = loadData(STORAGE.registrations, []);

let attendance = loadData(STORAGE.attendance, []);

let results = loadData(STORAGE.results, []);

let fees = loadData(STORAGE.fees, []);

let library = loadData(STORAGE.library, []);

/* =====================================================
   EDITING STATE
===================================================== */

let editingStudentId = null;

/* =====================================================
   DOM READY
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initializeDemoData();

  setupNavigation();

  setupEvents();

  setDefaultDates();

  updateAll();
});

/* =====================================================
   STORAGE FUNCTIONS
===================================================== */

function loadData(key, defaultValue) {
  const data = localStorage.getItem(key);

  if (!data) {
    return defaultValue;
  }

  try {
    return JSON.parse(data);
  } catch {
    return defaultValue;
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

/* =====================================================
   DEMO DATA
===================================================== */

function initializeDemoData() {
  if (students.length === 0) {
    students = [
      {
        id: "ST001",
        name: "Abebe Kebede",
        gender: "Male",
        department: "Computer Science",
        year: "3",
        email: "abebe@example.com",
      },

      {
        id: "ST002",
        name: "Amina Hassan",
        gender: "Female",
        department: "Information Technology",
        year: "2",
        email: "amina@example.com",
      },

      {
        id: "ST003",
        name: "Daniel Tadesse",
        gender: "Male",
        department: "Software Engineering",
        year: "4",
        email: "daniel@example.com",
      },

      {
        id: "ST004",
        name: "Hana Bekele",
        gender: "Female",
        department: "Information Systems",
        year: "1",
        email: "hana@example.com",
      },
    ];

    saveData(STORAGE.students, students);
  }

  if (courses.length === 0) {
    courses = [
      {
        id: "C001",
        code: "CS301",
        name: "Web Development",
        credit: 3,
        department: "Computer Science",
      },

      {
        id: "C002",
        code: "CS302",
        name: "Database Systems",
        credit: 3,
        department: "Computer Science",
      },

      {
        id: "C003",
        code: "IT301",
        name: "Network Administration",
        credit: 3,
        department: "Information Technology",
      },

      {
        id: "C004",
        code: "SE401",
        name: "Software Engineering",
        credit: 3,
        department: "Software Engineering",
      },

      {
        id: "C005",
        code: "IS201",
        name: "Information Systems",
        credit: 3,
        department: "Information Systems",
      },
    ];

    saveData(STORAGE.courses, courses);
  }
}

/* =====================================================
   NAVIGATION
===================================================== */

function setupNavigation() {
  const buttons = document.querySelectorAll(".nav-btn");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const section = button.dataset.section;

      buttons.forEach((btn) => btn.classList.remove("active"));

      button.classList.add("active");

      document
        .querySelectorAll(".page-section")
        .forEach((page) => page.classList.remove("active"));

      document.getElementById(section).classList.add("active");

      document.getElementById("pageTitle").textContent =
        button.textContent.trim();
    });
  });
}

/* =====================================================
   EVENTS
===================================================== */

function setupEvents() {
  /* Student */

  document
    .getElementById("addStudentBtn")
    .addEventListener("click", openStudentModal);

  document
    .getElementById("closeStudentModal")
    .addEventListener("click", closeStudentModal);

  document
    .getElementById("studentForm")
    .addEventListener("submit", saveStudent);

  /* Student filters */

  document
    .getElementById("studentSearch")
    .addEventListener("input", displayStudents);

  document
    .getElementById("departmentFilter")
    .addEventListener("change", displayStudents);

  document
    .getElementById("yearFilter")
    .addEventListener("change", displayStudents);

  document
    .getElementById("genderFilter")
    .addEventListener("change", displayStudents);

  /* Course */

  document.getElementById("addCourseBtn").addEventListener("click", addCourse);

  /* Registration */

  document
    .getElementById("registerBtn")
    .addEventListener("click", registerCourse);

  /* Attendance */

  document
    .getElementById("attendanceBtn")
    .addEventListener("click", saveAttendance);

  /* Results */

  document.getElementById("resultBtn").addEventListener("click", saveResult);

  /* Fees */

  document.getElementById("feeBtn").addEventListener("click", saveFee);

  /* Library */

  document.getElementById("libraryBtn").addEventListener("click", issueBook);

  /* Reports */

  document
    .getElementById("printReportBtn")
    .addEventListener("click", function () {
      window.print();
    });

  /* Reset */

  document.getElementById("resetDataBtn").addEventListener("click", resetData);
}

/* =====================================================
   UPDATE EVERYTHING
===================================================== */

function updateAll() {
  displayStudents();

  displayCourses();

  populateStudentSelects();

  populateCourseSelects();

  displayRegistrations();

  displayAttendance();

  displayResults();

  displayFees();

  displayLibrary();

  updateDashboard();

  updateReports();
}

/* =====================================================
   STUDENT MANAGEMENT
===================================================== */

function openStudentModal() {
  editingStudentId = null;

  document.getElementById("studentModalTitle").textContent = "Add Student";

  document.getElementById("studentForm").reset();

  document.getElementById("studentModal").classList.remove("hidden");
}

function closeStudentModal() {
  document.getElementById("studentModal").classList.add("hidden");
}

function saveStudent(event) {
  event.preventDefault();

  const student = {
    id: document.getElementById("studentId").value.trim(),

    name: document.getElementById("studentName").value.trim(),

    gender: document.getElementById("studentGender").value,

    department: document.getElementById("studentDepartment").value,

    year: document.getElementById("studentYear").value,

    email: document.getElementById("studentEmail").value.trim(),
  };

  if (!student.id || !student.name || !student.email) {
    alert("Please complete all required fields.");

    return;
  }

  /*
        Prevent duplicate IDs
    */

  const duplicate = students.some(function (item) {
    return item.id === student.id && item.id !== editingStudentId;
  });

  if (duplicate) {
    alert("Student ID already exists.");

    return;
  }

  if (editingStudentId) {
    students = students.map(function (item) {
      return item.id === editingStudentId ? student : item;
    });
  } else {
    students.push(student);
  }

  saveData(STORAGE.students, students);

  closeStudentModal();

  updateAll();
}

function editStudent(id) {
  const student = students.find((item) => item.id === id);

  if (!student) {
    return;
  }

  editingStudentId = id;

  document.getElementById("studentModalTitle").textContent = "Edit Student";

  document.getElementById("studentId").value = student.id;

  document.getElementById("studentName").value = student.name;

  document.getElementById("studentGender").value = student.gender;

  document.getElementById("studentDepartment").value = student.department;

  document.getElementById("studentYear").value = student.year;

  document.getElementById("studentEmail").value = student.email;

  document.getElementById("studentModal").classList.remove("hidden");
}

function deleteStudent(id) {
  const student = students.find((item) => item.id === id);

  if (!student) {
    return;
  }

  if (!confirm(`Delete ${student.name}?`)) {
    return;
  }

  students = students.filter((item) => item.id !== id);

  /*
        Remove related records
    */

  registrations = registrations.filter((item) => item.studentId !== id);

  attendance = attendance.filter((item) => item.studentId !== id);

  results = results.filter((item) => item.studentId !== id);

  fees = fees.filter((item) => item.studentId !== id);

  library = library.filter((item) => item.studentId !== id);

  saveData(STORAGE.students, students);

  saveData(STORAGE.registrations, registrations);

  saveData(STORAGE.attendance, attendance);

  saveData(STORAGE.results, results);

  saveData(STORAGE.fees, fees);

  saveData(STORAGE.library, library);

  updateAll();
}

/* =====================================================
   DISPLAY STUDENTS
===================================================== */

function displayStudents() {
  const search = document
    .getElementById("studentSearch")
    .value.toLowerCase()
    .trim();

  const department = document.getElementById("departmentFilter").value;

  const year = document.getElementById("yearFilter").value;

  const gender = document.getElementById("genderFilter").value;

  let filtered = students.filter(function (student) {
    const matchesSearch =
      !search ||
      student.id.toLowerCase().includes(search) ||
      student.name.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search);

    const matchesDepartment =
      department === "all" || student.department === department;

    const matchesYear = year === "all" || student.year === year;

    const matchesGender = gender === "all" || student.gender === gender;

    return matchesSearch && matchesDepartment && matchesYear && matchesGender;
  });

  const table = document.getElementById("studentsTable");

  table.innerHTML = "";

  document
    .getElementById("studentsEmpty")
    .classList.toggle("hidden", filtered.length > 0);

  filtered.forEach(function (student) {
    const row = document.createElement("tr");

    row.innerHTML = `

                <td>
                    ${escapeHTML(student.id)}
                </td>

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(student.gender)}
                </td>

                <td>
                    ${escapeHTML(student.department)}
                </td>

                <td>
                    Year ${student.year}
                </td>

                <td>
                    ${escapeHTML(student.email)}
                </td>

                <td>

                    <button
                        class="edit-btn"
                        onclick="editStudent('${student.id}')"
                    >
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteStudent('${student.id}')"
                    >
                        Delete
                    </button>

                </td>

            `;

    table.appendChild(row);
  });
}

/* =====================================================
   COURSE MANAGEMENT
===================================================== */

function addCourse() {
  const code = prompt("Enter course code:");

  if (!code) {
    return;
  }

  const name = prompt("Enter course name:");

  if (!name) {
    return;
  }

  const credit = Number(prompt("Enter credit hours:"));

  if (!credit || credit <= 0) {
    alert("Invalid credit value.");

    return;
  }

  const department = prompt("Enter department:");

  if (!department) {
    return;
  }

  courses.push({
    id: "C" + Date.now(),

    code: code,

    name: name,

    credit: credit,

    department: department,
  });

  saveData(STORAGE.courses, courses);

  updateAll();
}

function displayCourses() {
  const table = document.getElementById("coursesTable");

  table.innerHTML = "";

  courses.forEach(function (course) {
    const row = document.createElement("tr");

    row.innerHTML = `

                <td>
                    ${escapeHTML(course.code)}
                </td>

                <td>
                    ${escapeHTML(course.name)}
                </td>

                <td>
                    ${course.credit}
                </td>

                <td>
                    ${escapeHTML(course.department)}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteCourse('${course.id}')"
                    >
                        Delete
                    </button>

                </td>

            `;

    table.appendChild(row);
  });
}

function deleteCourse(id) {
  const course = courses.find((item) => item.id === id);

  if (!course) {
    return;
  }

  if (!confirm(`Delete ${course.name}?`)) {
    return;
  }

  courses = courses.filter((item) => item.id !== id);

  registrations = registrations.filter((item) => item.courseId !== id);

  results = results.filter((item) => item.courseId !== id);

  attendance = attendance.filter((item) => item.courseId !== id);

  saveData(STORAGE.courses, courses);

  saveData(STORAGE.registrations, registrations);

  saveData(STORAGE.results, results);

  saveData(STORAGE.attendance, attendance);

  updateAll();
}

/* =====================================================
   SELECT OPTIONS
===================================================== */

function populateStudentSelects() {
  const ids = [
    "registrationStudent",

    "attendanceStudent",

    "resultStudent",

    "feeStudent",

    "libraryStudent",
  ];

  ids.forEach(function (id) {
    const select = document.getElementById(id);

    if (!select) {
      return;
    }

    const oldValue = select.value;

    select.innerHTML = '<option value="">Select student</option>';

    students.forEach(function (student) {
      const option = document.createElement("option");

      option.value = student.id;

      option.textContent = `${student.id} - ${student.name}`;

      select.appendChild(option);
    });

    if (oldValue) {
      select.value = oldValue;
    }
  });
}

function populateCourseSelects() {
  const ids = ["registrationCourse", "attendanceCourse", "resultCourse"];

  ids.forEach(function (id) {
    const select = document.getElementById(id);

    if (!select) {
      return;
    }

    const oldValue = select.value;

    select.innerHTML = '<option value="">Select course</option>';

    courses.forEach(function (course) {
      const option = document.createElement("option");

      option.value = course.id;

      option.textContent = `${course.code} - ${course.name}`;

      select.appendChild(option);
    });

    if (oldValue) {
      select.value = oldValue;
    }
  });
}

/* =====================================================
   COURSE REGISTRATION
===================================================== */

function registerCourse() {
  const studentId = document.getElementById("registrationStudent").value;

  const courseId = document.getElementById("registrationCourse").value;

  const semester = document.getElementById("registrationSemester").value;

  const academicYear = document.getElementById("registrationYear").value.trim();

  if (!studentId || !courseId || !academicYear) {
    alert("Please complete registration information.");

    return;
  }

  /*
        Prevent duplicate registration
    */

  const duplicate = registrations.some(function (item) {
    return (
      item.studentId === studentId &&
      item.courseId === courseId &&
      item.semester === semester &&
      item.academicYear === academicYear
    );
  });

  if (duplicate) {
    alert("Student is already registered for this course.");

    return;
  }

  registrations.push({
    id: Date.now(),

    studentId,

    courseId,

    semester,

    academicYear,
  });

  saveData(STORAGE.registrations, registrations);

  displayRegistrations();

  updateDashboard();
}

function displayRegistrations() {
  const table = document.getElementById("registrationTable");

  table.innerHTML = "";

  registrations.forEach(function (item) {
    const student = getStudent(item.studentId);

    const course = getCourse(item.courseId);

    if (!student || !course) {
      return;
    }

    const row = document.createElement("tr");

    row.innerHTML = `

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(course.code)}
                    -
                    ${escapeHTML(course.name)}
                </td>

                <td>
                    ${escapeHTML(item.semester)}
                </td>

                <td>
                    ${escapeHTML(item.academicYear)}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteRegistration(${item.id})"
                    >
                        Remove
                    </button>

                </td>

            `;

    table.appendChild(row);
  });
}

function deleteRegistration(id) {
  registrations = registrations.filter((item) => item.id !== id);

  saveData(STORAGE.registrations, registrations);

  updateAll();
}

/* =====================================================
   ATTENDANCE
===================================================== */

function saveAttendance() {
  const studentId = document.getElementById("attendanceStudent").value;

  const courseId = document.getElementById("attendanceCourse").value;

  const date = document.getElementById("attendanceDate").value;

  const status = document.getElementById("attendanceStatus").value;

  if (!studentId || !courseId || !date) {
    alert("Please complete attendance information.");

    return;
  }

  attendance.push({
    id: Date.now(),

    studentId,

    courseId,

    date,

    status,
  });

  saveData(STORAGE.attendance, attendance);

  displayAttendance();

  updateReports();
}

function displayAttendance() {
  const table = document.getElementById("attendanceTable");

  table.innerHTML = "";

  attendance
    .slice()
    .reverse()
    .forEach(function (item) {
      const student = getStudent(item.studentId);

      const course = getCourse(item.courseId);

      if (!student || !course) {
        return;
      }

      const row = document.createElement("tr");

      row.innerHTML = `

                    <td>
                        ${escapeHTML(student.name)}
                    </td>

                    <td>
                        ${escapeHTML(course.code)}
                    </td>

                    <td>
                        ${item.date}
                    </td>

                    <td>
                        ${getStatusBadge(item.status)}
                    </td>

                    <td>

                        <button
                            class="delete-btn"
                            onclick="deleteAttendance(${item.id})"
                        >
                            Delete
                        </button>

                    </td>

                `;

      table.appendChild(row);
    });
}

function deleteAttendance(id) {
  attendance = attendance.filter((item) => item.id !== id);

  saveData(STORAGE.attendance, attendance);

  updateAll();
}

/* =====================================================
   RESULTS
===================================================== */

function saveResult() {
  const studentId = document.getElementById("resultStudent").value;

  const courseId = document.getElementById("resultCourse").value;

  const assignment = Number(document.getElementById("assignmentMark").value);

  const midterm = Number(document.getElementById("midtermMark").value);

  const finalExam = Number(document.getElementById("finalMark").value);

  if (!studentId || !courseId) {
    alert("Please select student and course.");

    return;
  }

  if (
    assignment < 0 ||
    assignment > 20 ||
    midterm < 0 ||
    midterm > 30 ||
    finalExam < 0 ||
    finalExam > 50
  ) {
    alert("Invalid marks. Assignment = 20, Midterm = 30, Final = 50.");

    return;
  }

  const total = assignment + midterm + finalExam;

  const grade = calculateGrade(total);

  /*
        Check if result already exists
    */

  const existing = results.find(
    (item) => item.studentId === studentId && item.courseId === courseId,
  );

  if (existing) {
    existing.assignment = assignment;

    existing.midterm = midterm;

    existing.finalExam = finalExam;

    existing.total = total;

    existing.grade = grade;
  } else {
    results.push({
      id: Date.now(),

      studentId,

      courseId,

      assignment,

      midterm,

      finalExam,

      total,

      grade,
    });
  }

  saveData(STORAGE.results, results);

  displayResults();

  updateDashboard();

  updateReports();
}

function calculateGrade(total) {
  if (total >= 90) {
    return "A+";
  }

  if (total >= 85) {
    return "A";
  }

  if (total >= 80) {
    return "A-";
  }

  if (total >= 75) {
    return "B+";
  }

  if (total >= 70) {
    return "B";
  }

  if (total >= 65) {
    return "B-";
  }

  if (total >= 60) {
    return "C+";
  }

  if (total >= 50) {
    return "C";
  }

  if (total >= 45) {
    return "D";
  }

  return "F";
}

function gradePoint(grade) {
  const points = {
    "A+": 4.0,

    A: 4.0,

    "A-": 3.75,

    "B+": 3.5,

    B: 3.0,

    "B-": 2.75,

    "C+": 2.5,

    C: 2.0,

    D: 1.0,

    F: 0.0,
  };

  return points[grade] ?? 0;
}

function displayResults() {
  const table = document.getElementById("resultsTable");

  table.innerHTML = "";

  results.forEach(function (item) {
    const student = getStudent(item.studentId);

    const course = getCourse(item.courseId);

    if (!student || !course) {
      return;
    }

    const row = document.createElement("tr");

    row.innerHTML = `

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(course.code)}
                </td>

                <td>
                    ${item.assignment}
                </td>

                <td>
                    ${item.midterm}
                </td>

                <td>
                    ${item.finalExam}
                </td>

                <td>
                    <strong>
                        ${item.total}
                    </strong>
                </td>

                <td>
                    ${getGradeBadge(item.grade)}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteResult(${item.id})"
                    >
                        Delete
                    </button>

                </td>

            `;

    table.appendChild(row);
  });
}

function deleteResult(id) {
  results = results.filter((item) => item.id !== id);

  saveData(STORAGE.results, results);

  updateAll();
}

/* =====================================================
   FEES
===================================================== */

function saveFee() {
  const studentId = document.getElementById("feeStudent").value;

  const totalFee = Number(document.getElementById("totalFee").value);

  const paidFee = Number(document.getElementById("paidFee").value);

  const paymentDate = document.getElementById("paymentDate").value;

  if (!studentId || totalFee < 0 || paidFee < 0 || !paymentDate) {
    alert("Please enter valid fee information.");

    return;
  }

  if (paidFee > totalFee) {
    alert("Paid amount cannot exceed total fee.");

    return;
  }

  const existing = fees.find((item) => item.studentId === studentId);

  if (existing) {
    existing.totalFee = totalFee;

    existing.paidFee = paidFee;

    existing.paymentDate = paymentDate;
  } else {
    fees.push({
      id: Date.now(),

      studentId,

      totalFee,

      paidFee,

      paymentDate,
    });
  }

  saveData(STORAGE.fees, fees);

  displayFees();

  updateDashboard();

  updateReports();
}

function displayFees() {
  const table = document.getElementById("feesTable");

  table.innerHTML = "";

  fees.forEach(function (item) {
    const student = getStudent(item.studentId);

    if (!student) {
      return;
    }

    const balance = item.totalFee - item.paidFee;

    const status =
      balance === 0 ? "Paid" : item.paidFee > 0 ? "Partial" : "Unpaid";

    const row = document.createElement("tr");

    row.innerHTML = `

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${formatCurrency(item.totalFee)}
                </td>

                <td>
                    ${formatCurrency(item.paidFee)}
                </td>

                <td>
                    ${formatCurrency(balance)}
                </td>

                <td>
                    ${getStatusBadge(status)}
                </td>

                <td>
                    ${item.paymentDate}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteFee(${item.id})"
                    >
                        Delete
                    </button>

                </td>

            `;

    table.appendChild(row);
  });
}

function deleteFee(id) {
  fees = fees.filter((item) => item.id !== id);

  saveData(STORAGE.fees, fees);

  updateAll();
}

/* =====================================================
   LIBRARY
===================================================== */

function issueBook() {
  const studentId = document.getElementById("libraryStudent").value;

  const bookTitle = document.getElementById("bookTitle").value.trim();

  const issueDate = document.getElementById("issueDate").value;

  const returnDate = document.getElementById("returnDate").value;

  if (!studentId || !bookTitle || !issueDate || !returnDate) {
    alert("Please complete all library fields.");

    return;
  }

  library.push({
    id: Date.now(),

    studentId,

    bookTitle,

    issueDate,

    returnDate,

    returned: false,
  });

  saveData(STORAGE.library, library);

  document.getElementById("bookTitle").value = "";

  displayLibrary();
}

function displayLibrary() {
  const table = document.getElementById("libraryTable");

  table.innerHTML = "";

  library.forEach(function (item) {
    const student = getStudent(item.studentId);

    if (!student) {
      return;
    }

    const status = item.returned ? "Returned" : "Borrowed";

    const row = document.createElement("tr");

    row.innerHTML = `

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(item.bookTitle)}
                </td>

                <td>
                    ${item.issueDate}
                </td>

                <td>
                    ${item.returnDate}
                </td>

                <td>
                    ${getStatusBadge(status)}
                </td>

                <td>

                    ${
                      !item.returned
                        ? `<button
                            class="edit-btn"
                            onclick="returnBook(${item.id})"
                        >
                            Return
                        </button>`
                        : ""
                    }

                    <button
                        class="delete-btn"
                        onclick="deleteLibrary(${item.id})"
                    >
                        Delete
                    </button>

                </td>

            `;

    table.appendChild(row);
  });
}

function returnBook(id) {
  const item = library.find((item) => item.id === id);

  if (!item) {
    return;
  }

  item.returned = true;

  saveData(STORAGE.library, library);

  displayLibrary();
}

function deleteLibrary(id) {
  library = library.filter((item) => item.id !== id);

  saveData(STORAGE.library, library);

  displayLibrary();
}

/* =====================================================
   DASHBOARD
===================================================== */

function updateDashboard() {
  document.getElementById("statStudents").textContent = students.length;

  document.getElementById("statCourses").textContent = courses.length;

  document.getElementById("statRegistrations").textContent =
    registrations.length;

  const outstanding = fees.reduce(function (total, fee) {
    return total + (fee.totalFee - fee.paidFee);
  }, 0);

  document.getElementById("statOutstanding").textContent =
    formatCurrency(outstanding);

  displayRecentStudents();

  displayAcademicOverview();
}

function displayRecentStudents() {
  const container = document.getElementById("recentStudents");

  const recent = students.slice(-5).reverse();

  container.innerHTML = "";

  if (recent.length === 0) {
    container.innerHTML = "<p>No students.</p>";

    return;
  }

  recent.forEach(function (student) {
    const div = document.createElement("div");

    div.className = "recent-student";

    div.innerHTML = `

                <span>
                    ${escapeHTML(student.name)}
                </span>

                <small>
                    ${escapeHTML(student.id)}
                </small>

            `;

    container.appendChild(div);
  });
}

function displayAcademicOverview() {
  const container = document.getElementById("academicOverview");

  const average =
    results.length === 0
      ? 0
      : results.reduce((sum, result) => sum + result.total, 0) / results.length;

  const passCount = results.filter((result) => result.total >= 50).length;

  const passRate =
    results.length === 0 ? 0 : (passCount / results.length) * 100;

  container.innerHTML = `

        <div class="report-item">

            <span>
                Results Recorded
            </span>

            <strong>
                ${results.length}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Average Mark
            </span>

            <strong>
                ${average.toFixed(2)}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Pass Rate
            </span>

            <strong>
                ${passRate.toFixed(1)}%
            </strong>

        </div>

    `;
}

/* =====================================================
   REPORTS
===================================================== */

function updateReports() {
  departmentReport();

  gradeDistributionReport();

  attendanceReport();

  financialReport();

  topStudentsReport();
}

/* =====================================================
   DEPARTMENT REPORT
===================================================== */

function departmentReport() {
  const container = document.getElementById("departmentReport");

  const departments = {};

  students.forEach(function (student) {
    departments[student.department] =
      (departments[student.department] || 0) + 1;
  });

  container.innerHTML = "";

  Object.entries(departments)
    .sort((a, b) => b[1] - a[1])
    .forEach(function ([department, count]) {
      container.innerHTML += `

                <div class="report-item">

                    <span>
                        ${escapeHTML(department)}
                    </span>

                    <strong>
                        ${count}
                    </strong>

                </div>

            `;
    });
}

/* =====================================================
   GRADE REPORT
===================================================== */

function gradeDistributionReport() {
  const container = document.getElementById("gradeReport");

  const grades = {};

  results.forEach(function (result) {
    grades[result.grade] = (grades[result.grade] || 0) + 1;
  });

  container.innerHTML = "";

  const order = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "D", "F"];

  order.forEach(function (grade) {
    if (!grades[grade]) {
      return;
    }

    container.innerHTML += `

                <div class="report-item">

                    <span>
                        ${grade}
                    </span>

                    <strong>
                        ${grades[grade]}
                    </strong>

                </div>

            `;
  });

  if (Object.keys(grades).length === 0) {
    container.innerHTML = "<p>No results available.</p>";
  }
}

/* =====================================================
   ATTENDANCE REPORT
===================================================== */

function attendanceReport() {
  const container = document.getElementById("attendanceReport");

  const present = attendance.filter((item) => item.status === "Present").length;

  const absent = attendance.filter((item) => item.status === "Absent").length;

  const late = attendance.filter((item) => item.status === "Late").length;

  const total = attendance.length;

  const rate = total === 0 ? 0 : (present / total) * 100;

  container.innerHTML = `

        <div class="report-item">

            <span>
                Present
            </span>

            <strong>
                ${present}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Absent
            </span>

            <strong>
                ${absent}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Late
            </span>

            <strong>
                ${late}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Attendance Rate
            </span>

            <strong>
                ${rate.toFixed(1)}%
            </strong>

        </div>

    `;
}

/* =====================================================
   FINANCIAL REPORT
===================================================== */

function financialReport() {
  const container = document.getElementById("financialReport");

  const totalFee = fees.reduce((sum, fee) => sum + fee.totalFee, 0);

  const paid = fees.reduce((sum, fee) => sum + fee.paidFee, 0);

  const outstanding = totalFee - paid;

  const collectionRate = totalFee === 0 ? 0 : (paid / totalFee) * 100;

  container.innerHTML = `

        <div class="report-item">

            <span>
                Total Fees
            </span>

            <strong>
                ${formatCurrency(totalFee)}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Collected
            </span>

            <strong>
                ${formatCurrency(paid)}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Outstanding
            </span>

            <strong>
                ${formatCurrency(outstanding)}
            </strong>

        </div>


        <div class="report-item">

            <span>
                Collection Rate
            </span>

            <strong>
                ${collectionRate.toFixed(1)}%
            </strong>

        </div>

    `;
}

/* =====================================================
   TOP STUDENTS
===================================================== */

function topStudentsReport() {
  const container = document.getElementById("topStudentsReport");

  const studentScores = {};

  results.forEach(function (result) {
    if (!studentScores[result.studentId]) {
      studentScores[result.studentId] = [];
    }

    studentScores[result.studentId].push(result.total);
  });

  const ranking = Object.entries(studentScores)
    .map(function ([studentId, marks]) {
      const student = getStudent(studentId);

      const average = marks.reduce((sum, mark) => sum + mark, 0) / marks.length;

      return {
        student,

        average,
      };
    })
    .filter((item) => item.student)
    .sort((a, b) => b.average - a.average)
    .slice(0, 5);

  container.innerHTML = "";

  if (ranking.length === 0) {
    container.innerHTML = "<p>No academic results available.</p>";

    return;
  }

  ranking.forEach(function (item, index) {
    container.innerHTML += `

                <div class="report-item">

                    <span>

                        ${index + 1}.
                        ${escapeHTML(item.student.name)}

                    </span>

                    <strong>
                        ${item.average.toFixed(2)}
                    </strong>

                </div>

            `;
  });
}

/* =====================================================
   HELPER FUNCTIONS
===================================================== */

function getStudent(id) {
  return students.find((student) => student.id === id);
}

function getCourse(id) {
  return courses.find((course) => course.id === id);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function getStatusBadge(status) {
  let className = "badge-success";

  if (status === "Absent" || status === "Unpaid" || status === "Borrowed") {
    className = "badge-danger";
  } else if (status === "Late" || status === "Partial") {
    className = "badge-warning";
  }

  return `

        <span class="badge ${className}">

            ${escapeHTML(status)}

        </span>

    `;
}

function getGradeBadge(grade) {
  if (grade === "F") {
    return `
            <span class="badge badge-danger">
                ${grade}
            </span>
        `;
  }

  if (grade.startsWith("A")) {
    return `
            <span class="badge badge-success">
                ${grade}
            </span>
        `;
  }

  return `
        <span class="badge badge-warning">
            ${grade}
        </span>
    `;
}

function escapeHTML(value) {
  const div = document.createElement("div");

  div.textContent = String(value);

  return div.innerHTML;
}

function getTodayDate() {
  const date = new Date();

  return date.toISOString().split("T")[0];
}

function setDefaultDates() {
  const today = getTodayDate();

  document.getElementById("attendanceDate").value = today;

  document.getElementById("paymentDate").value = today;

  document.getElementById("issueDate").value = today;

  const returnDate = new Date();

  returnDate.setDate(returnDate.getDate() + 14);

  document.getElementById("returnDate").value = returnDate
    .toISOString()
    .split("T")[0];

  document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
}

/* =====================================================
   RESET DATA
===================================================== */

function resetData() {
  if (!confirm("Are you sure you want to delete all system data?")) {
    return;
  }

  Object.values(STORAGE).forEach(function (key) {
    localStorage.removeItem(key);
  });

  location.reload();
}
