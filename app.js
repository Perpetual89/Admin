
const MEMBERS_KEY = "church_members";
const ATTENDANCE_KEY = "church_attendance";
const ADMIN_PASSWORD = "churchadmin123";

function loadMembers() {
  return JSON.parse(localStorage.getItem(MEMBERS_KEY)) || {};
}

function saveMembers(data) {
  localStorage.setItem(MEMBERS_KEY, JSON.stringify(data));
}

function loadAttendance() {
  return JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || [];
}

function saveAttendance(data) {
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(data));
}

function generateMemberId() {
  return "CHM" + Math.floor(100000 + Math.random() * 900000);
}

function registerMember() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const area = document.getElementById("area").value.trim();

  if (!name || !phone || !area) {
    alert("Please fill all fields.");
    return;
  }

  const memberId = generateMemberId();

  const members = loadMembers();

  members[memberId] = {
    memberId,
    name,
    phone,
    area
  };

  saveMembers(members);

  markAttendanceInternal(memberId);

  document.getElementById("message").innerHTML =
    `Registration successful.<br><br>Your Membership ID:<br><strong>${memberId}</strong>`;
}

function checkMember() {
  const memberId = document.getElementById("memberIdInput").value.trim();

  const members = loadMembers();

  if (!members[memberId]) {
    alert("Member not found.");
    return;
  }

  const member = members[memberId];

  markAttendanceInternal(memberId);

  document.getElementById("message").innerHTML =
    `Welcome ${member.name}<br>Attendance Marked Successfully`;
}

function markAttendanceInternal(memberId) {
  const attendance = loadAttendance();

  const now = new Date();

  attendance.push({
    memberId,
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString()
  });

  saveAttendance(attendance);
}

function adminLogin() {
  const password = document.getElementById("adminPassword").value;

  if (password !== ADMIN_PASSWORD) {
    alert("Invalid password.");
    return;
  }

  document.getElementById("adminPanel").classList.remove("hidden");
  alert("Admin login successful.");
}

function showMembers() {
  const members = loadMembers();

  let html = `
    <table>
      <tr>
        <th>Member ID</th>
        <th>Name</th>
        <th>Phone</th>
        <th>Area</th>
      </tr>
  `;

  Object.values(members).forEach(member => {
    html += `
      <tr>
        <td>${member.memberId}</td>
        <td>${member.name}</td>
        <td>${member.phone}</td>
        <td>${member.area}</td>
      </tr>
    `;
  });

  html += "</table>";

  document.getElementById("adminData").innerHTML = html;
}

function showAttendance() {
  const attendance = loadAttendance();

  let html = `
    <table>
      <tr>
        <th>Member ID</th>
        <th>Date</th>
        <th>Time</th>
      </tr>
  `;

  attendance.reverse().forEach(item => {
    html += `
      <tr>
        <td>${item.memberId}</td>
        <td>${item.date}</td>
        <td>${item.time}</td>
      </tr>
    `;
  });

  html += "</table>";

  document.getElementById("adminData").innerHTML = html;
}
