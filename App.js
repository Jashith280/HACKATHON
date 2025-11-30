<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Mentor Dashboard – Clean Advanced Version</title>

<style>

/* =========================================================
   ================ 1. GLOBAL THEME & BODY =================
   ========================================================= */

:root{
  --bg:#0f1724;
  --panel:#0b1220;
  --muted:#9aa4b2;
  --accent:#3b82f6;
  --shadow:0 6px 20px rgba(0,0,0,0.25);
}

body{
  margin:0;
  font-family:"Segoe UI", system-ui;
  background:var(--bg);
  color:#e2e8f0;
  display:flex;
  min-height:100vh;
  transition:300ms;
}

body.light{
  --bg:#f5f7fb;
  --panel:#ffffff;
  --muted:#6b7280;
  color:#111827;
}

/* =========================================================
   ==================== 2. SIDEBAR =========================
   ========================================================= */

.sidebar{
  width:260px;
  background:var(--panel);
  padding:22px;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  box-shadow:var(--shadow);
}

.nav{
  list-style:none;
  padding:0;
  margin:0;
}

.nav li{
  padding:12px;
  border-radius:10px;
  margin-bottom:6px;
  cursor:pointer;
  transition:200ms;
  display:flex;
  align-items:center;
  gap:10px;
}

.nav li:hover{
  background:rgba(255,255,255,0.05);
}

.nav li.active{
  background:rgba(255,255,255,0.08);
  font-weight:600;
}

/* =========================================================
   ====================== 3. MAIN ===========================
   ========================================================= */

.main{
  flex:1;
  padding:25px 30px;
  overflow:auto;
}

.header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:14px;
  position:sticky;
  top:0;
  background:var(--bg);
  padding-bottom:10px;
  z-index:10;
}

.search-box{
  flex:1;
  display:flex;
  align-items:center;
  gap:10px;
}

.search-box input{
  flex:1;
  padding:10px 14px;
  background:rgba(255,255,255,0.05);
  border:none;
  border-radius:10px;
  color:inherit;
}

button, .btn{
  background:var(--accent);
  padding:10px 14px;
  border:none;
  color:white;
  border-radius:8px;
  font-weight:600;
  cursor:pointer;
}

.btn.secondary{
  background:transparent;
  border:1px solid rgba(255,255,255,0.12);
}

/* =========================================================
   ===================== 4. CARDS ===========================
   ========================================================= */

.cards{
  display:grid;
  grid-template-columns:repeat(auto-fit, minmax(220px,1fr));
  gap:16px;
}

.card{
  background:var(--panel);
  padding:18px;
  border-radius:14px;
  box-shadow:var(--shadow);
  transition:200ms;
}

.card:hover{
  transform:translateY(-5px);
}

.card h3{
  font-size:14px;
  margin:0;
  color:var(--muted);
}

.card p{
  font-size:26px;
  margin:6px 0 0;
  font-weight:700;
}

/* Quick Actions Box */
.quick-card{
  margin-top:18px;
  background:var(--panel);
  padding:20px;
  border-radius:14px;
  box-shadow:var(--shadow);
}

/* =========================================================
   ===================== 5. TABLES ==========================
   ========================================================= */

table{
  width:100%;
  border-collapse:collapse;
  margin-top:12px;
}

th, td{
  padding:11px;
  border-bottom:1px solid rgba(255,255,255,0.08);
}

th{
  background:rgba(255,255,255,0.03);
  text-align:left;
  font-weight:600;
  color:var(--muted);
}

.student-row{
  cursor:pointer;
  transition:200ms;
}

.student-row:hover{
  background:rgba(255,255,255,0.03);
}

/* Status badges */
.status-badge{
  padding:6px 12px;
  font-size:12px;
  border-radius:50px;
  font-weight:600;
}

.status-progress{ background:#2563eb33; color:#3b82f6; }
.status-completed{ background:#16a34a33; color:#22c55e; }
.status-pending{ background:#f9731633; color:#fb923c; }

/* Marks input */
input[type="number"]{
  width:80px;
  padding:6px;
  border-radius:8px;
  background:rgba(255,255,255,0.08);
  border:none;
  color:inherit;
}

/* =========================================================
   ==================== 6. MODAL ============================
   ========================================================= */

.modal-backdrop{
  position:fixed;
  inset:0;
  display:none;
  background:rgba(0,0,0,0.5);
  align-items:center;
  justify-content:center;
}

.modal{
  background:var(--panel);
  padding:20px;
  width:380px;
  border-radius:12px;
  box-shadow:var(--shadow);
}

.modal input, .modal select{
  width:100%;
  margin-top:8px;
  padding:10px;
  background:rgba(255,255,255,0.08);
  border:none;
  border-radius:8px;
  color:inherit;
}

/* Highlight row */
.highlight-row{
  outline:3px solid #38bdf8;
  outline-offset:2px;
}

.section{ display:none; }
.section.active{ display:block; }

</style>
</head>

<body>

<!-- =====================================================
     ==================== SIDEBAR =========================
     ===================================================== -->

<div class="sidebar">
  <div>
    <h2>🟪 Mentor Panel</h2>
    <ul class="nav">
      <li class="active" data-sec="dashboard">🏠 Dashboard</li>
      <li data-sec="students">👩‍🎓 My Students</li>
      <li data-sec="internships">📄 Internships</li>
      <li data-sec="evaluations">🧑‍🏫 Mark Evaluations</li>
    </ul>
  </div>

  <div>
    <button class="btn secondary" id="themeToggle">🌗 Theme</button>
    <button class="btn secondary" id="addStudent">+ Add Student</button>
    <p style="color:var(--muted)">👤 Mentor: You</p>
  </div>
</div>

<!-- =====================================================
     ==================== MAIN BODY =======================
     ===================================================== -->

<div class="main">

  <div class="header">
    <div class="search-box">
      <input id="searchBox" placeholder="Search students or projects...">
    </div>

    <button id="exportCSV">Export Students CSV</button>
    <button id="exportMarksCSV">Export Marks CSV</button>
  </div>

  <!-- DASHBOARD -->
  <div id="dashboard" class="section active">
    <div class="cards">
      <div class="card"><h3>Total Students</h3><p id="sCount">10</p></div>
      <div class="card"><h3>Internship Projects</h3><p>10</p></div>
      <div class="card"><h3>Pending Evaluations</h3><p id="pending">5</p></div>
    </div>

    <!-- ⭐ ADDED BACK: QUICK ACTIONS -->
    <div class="quick-card">
      <h3 style="margin:0 0 10px">Quick Actions</h3>
      <div style="margin-top:10px;display:flex;gap:8px">
        <button class="btn" id="jumpStudents">View Students</button>
        <button class="btn" id="jumpEvaluations">Open Evaluations</button>
      </div>
    </div>

  </div>

  <!-- STUDENTS -->
  <div id="students" class="section">
    <h2>My Students</h2>
    <table id="studentsTable">
      <thead><tr><th>Name</th><th>Project</th><th>Status</th></tr></thead>
      <tbody></tbody>
    </table>
  </div>

  <!-- INTERNSHIPS -->
  <div id="internships" class="section">
    <h2>Internship Deadlines</h2>
    <ul id="internList"></ul>
  </div>

  <!-- EVALUATIONS -->
  <div id="evaluations" class="section">
    <h2>Mark Evaluations</h2>
    <table id="marksTable">
      <thead><tr><th>Name</th><th>Project</th><th>Marks</th></tr></thead>
      <tbody></tbody>
    </table>
  </div>
</div>

<!-- ADD STUDENT MODAL -->
<div class="modal-backdrop" id="modal">
  <div class="modal">
    <h3>Add New Student</h3>
    <input id="newName" placeholder="Name">
    <input id="newProject" placeholder="Project">
    <select id="newStatus">
      <option>In Progress</option>
      <option>Completed</option>
      <option>Pending</option>
    </select>
    <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px">
      <button class="btn secondary" id="closeModal">Cancel</button>
      <button class="btn" id="saveStudent">Add</button>
    </div>
  </div>
</div>

<!-- =====================================================
     ==================== JAVASCRIPT ======================
     ===================================================== -->

<script>

/* =========================================================
   ================ 1. INITIAL DATA =========================
   ========================================================= */

let students = [
  {name:"Aditya Verma", project:"Chatbot Integration", status:"Completed"},
  {name:"Ananya Iyer", project:"Chat Summarizer", status:"In Progress"},
  {name:"Aryan Mehta", project:"Social Media Analytics", status:"In Progress"},
  {name:"Diya Raj", project:"Virtual Internship Portal", status:"In Progress"},
  {name:"Kavya Patel", project:"Medical Report Classifier", status:"Pending"},
  {name:"Manish Gupta", project:"Bug Tracker System", status:"Completed"},
  {name:"Priya Nair", project:"Data Visualization Dashboard", status:"In Progress"},
  {name:"Rahul Singh", project:"E-commerce Recommendation", status:"Completed"},
  {name:"Riya Sharma", project:"AI Resume Screener", status:"In Progress"},
  {name:"Vikram Rao", project:"AI Tutor Assistant", status:"Pending"},
];

let marks = {}; // store marks per student

/* =========================================================
   ================ 2. RENDER FUNCTIONS =====================
   ========================================================= */

function renderStudents(){
  const body=document.querySelector("#studentsTable tbody");
  body.innerHTML="";

  students.forEach(s=>{
    const tr=document.createElement("tr");
    tr.className="student-row";
    tr.innerHTML = `
      <td>${s.name}</td>
      <td>${s.project}</td>
      <td>${statusBadge(s.status)}</td>
    `;
    tr.onclick=()=> jumpToEvaluation(s.name);
    body.appendChild(tr);
  });
}

function statusBadge(st){
  if(st==="Completed") return `<span class="status-badge status-completed">${st}</span>`;
  if(st==="In Progress") return `<span class="status-badge status-progress">${st}</span>`;
  return `<span class="status-badge status-pending">${st}</span>`;
}

function renderInternships(){
  const data = [
    ["AI Resume Screener","Nov 10"],
    ["Chatbot Integration","Nov 12"],
    ["Data Visualization Dashboard","Nov 15"],
    ["Social Media Analytics","Nov 18"],
    ["Medical Report Classifier","Nov 20"],
    ["E-commerce Recommendation","Nov 22"],
    ["Chat Summarizer","Nov 24"],
    ["Bug Tracker System","Nov 26"],
    ["Virtual Internship Portal","Nov 28"],
    ["AI Tutor Assistant","Nov 30"],
  ];

  const ul=document.getElementById("internList");
  ul.innerHTML = data.map(x=>`<li>${x[0]} — Due: ${x[1]}</li>`).join("");
}

function renderMarks(){
  const body=document.querySelector("#marksTable tbody");
  body.innerHTML="";

  students.forEach(s=>{
    const tr=document.createElement("tr");
    tr.dataset.name = s.name;
    tr.innerHTML = `
      <td>${s.name}</td>
      <td>${s.project}</td>
      <td><input type="number" min="0" max="100" value="${marks[s.name]||""}"></td>
    `;
    tr.querySelector("input").onchange = e=>{
      marks[s.name]=e.target.value;
      updatePending();
    };
    body.appendChild(tr);
  });
}

/* =========================================================
   ============= 3. UPDATE DASHBOARD (Pending) ==============
   ========================================================= */

function updatePending(){
  let p=0;
  students.forEach(s=>{
    if(!marks[s.name] || marks[s.name]==="") p++;
  });
  document.getElementById("pending").innerText=p;
}

/* =========================================================
   ================ 4. NAVIGATION ===========================
   ========================================================= */

document.querySelectorAll(".nav li").forEach(li=>{
  li.onclick=()=>{
    document.querySelectorAll(".nav li").forEach(x=>x.classList.remove("active"));
    li.classList.add("active");

    document.querySelectorAll(".section").forEach(sec=>sec.classList.remove("active"));
    document.getElementById(li.dataset.sec).classList.add("active");
  };
});

/* Quick Actions Buttons */
document.getElementById("jumpStudents").onclick=()=>{
  document.querySelector(`[data-sec="students"]`).click();
};

document.getElementById("jumpEvaluations").onclick=()=>{
  document.querySelector(`[data-sec="evaluations"]`).click();
};

/* =========================================================
   ================= 5. SEARCH FILTER ======================
   ========================================================= */

document.getElementById("searchBox").oninput=()=>{
  let q=document.getElementById("searchBox").value.toLowerCase();

  document.querySelectorAll("#studentsTable tbody tr").forEach(tr=>{
    tr.style.display = tr.innerText.toLowerCase().includes(q) ? "" : "none";
  });

  document.querySelectorAll("#marksTable tbody tr").forEach(tr=>{
    tr.style.display = tr.innerText.toLowerCase().includes(q) ? "" : "none";
  });
};

/* =========================================================
   ================ 6. JUMP TO EVALUATION ===================
   ========================================================= */

function jumpToEvaluation(name){
  document.querySelector(`[data-sec="evaluations"]`).click();

  const row=document.querySelector(`#marksTable tr[data-name="${name}"]`);
  if(row){
    row.classList.add("highlight-row");
    const inp=row.querySelector("input");
    inp.focus();
    setTimeout(()=> row.classList.remove("highlight-row"),2000);
  }
}

/* =========================================================
   ================ 7. CSV EXPORT ===========================
   ========================================================= */

function quote(x){ return `"${String(x).replace(/"/g,'""')}"`; }

document.getElementById("exportCSV").onclick=()=>{
  let lines=["Name,Project,Status"];
  students.forEach(s=>{
    lines.push([quote(s.name),quote(s.project),quote(s.status)].join(","));
  });
  downloadCSV(lines.join("\n"),"students_clean.csv");
};

document.getElementById("exportMarksCSV").onclick=()=>{
  let lines=["Name,Project,Marks"];
  students.forEach(s=>{
    lines.push([quote(s.name),quote(s.project),quote(marks[s.name]||"")].join(","));
  });
  downloadCSV(lines.join("\n"),"marks_clean.csv");
};

function downloadCSV(text,file){
  const blob=new Blob([text],{type:"text/csv"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download=file;
  a.click();
}

/* =========================================================
   ================= 8. THEME SWITCH ========================
   ========================================================= */

document.getElementById("themeToggle").onclick=()=>{
  document.body.classList.toggle("light");
};

/* =========================================================
   ================= 9. ADD STUDENT MODAL ==================
   ========================================================= */

const modal=document.getElementById("modal");

document.getElementById("addStudent").onclick=()=> modal.style.display="flex";
document.getElementById("closeModal").onclick=()=> modal.style.display="none";

document.getElementById("saveStudent").onclick=()=>{

  let n=document.getElementById("newName").value.trim();
  let p=document.getElementById("newProject").value.trim();
  let s=document.getElementById("newStatus").value;

  if(!n || !p){
    alert("Enter name & project");
    return;
  }

  students.push({name:n, project:p, status:s});
  students.sort((a,b)=> a.name.localeCompare(b.name));

  renderStudents();
  renderMarks();
  updatePending();

  modal.style.display="none";
};


/* =========================================================
   ================== INITIAL RENDER ========================
   ========================================================= */

renderStudents();
renderInternships();
renderMarks();
updatePending();

</script>

</body>
</html>
