// p.js

// Get elements
const registerBtn = document.getElementById("registerBtn");
const appointmentBtn = document.getElementById("appointmentBtn");
const medicineBtn = document.getElementById("medicineBtn");

let currentPatientProblem = "";

const message = document.getElementById("message");
const appointmentList = document.getElementById("appointmentList");

// Patient Registration
registerBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const problem = document.getElementById("problem").value;
  currentPatientProblem = problem;

  if (name === "" || age === "" || problem === "") {
    message.innerText = "Please fill all patient fields";
    message.style.color = "red";
    return;
  }

  message.innerText = "Patient registered successfully";
  message.style.color = "green";

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("problem").value = "";
});

// Book Appointment
appointmentBtn.addEventListener("click", () => {
  const doctor = document.getElementById("doctor").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (doctor === "" || date === "" || time === "") {
    message.innerText = "Please complete appointment details";
    message.style.color = "red";
    return;
  }

  const li = document.createElement("li");
  li.innerText = doctor + " - " + date + " at " + time + (currentPatientProblem ? " - Problem: " + currentPatientProblem : "");
  appointmentList.appendChild(li);

  message.innerText = "Appointment booked successfully";
  message.style.color = "green";

  // Clear inputs
  document.getElementById("doctor").value = "";
  document.getElementById("date").value = "";
  document.getElementById("time").value = "";
});

// Save Medicine
medicineBtn.addEventListener("click", () => {
  const medicine = document.getElementById("medicine").value;

  if (medicine === "") {
    message.innerText = "Enter medicine name";
    message.style.color = "red";
    return;
  }

  message.innerText = "Medicine saved successfully";
  message.style.color = "green";

  document.getElementById("medicine").value = "";
});
