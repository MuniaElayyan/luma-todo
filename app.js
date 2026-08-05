const taskForm=document.querySelector("#taskForm");
const taskInput=document.querySelector("#taskInput");
const taskList=document.querySelector("#taskList");
const emptyMessage=document.querySelector("#emptyMessage");
const taskCounter=document.querySelector("#taskCounter");
const progressBar=document.querySelector("#progressBar");
const progressText=document.querySelector("#progressText");
const moodButtons=document.querySelectorAll(".mood-btn");
const moodMessage=document.querySelector("#moodMessage");
const themeToggle=document.querySelector("#themeToggle");
const themeIcon=document.querySelector("#themeIcon");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

if(localStorage.theme==="dark"){
document.documentElement.classList.add("dark");
themeIcon.setAttribute("data-lucide","sun");
}

themeToggle.addEventListener("click",()=>{
document.documentElement.classList.toggle("dark");
if(document.documentElement.classList.contains("dark")){
localStorage.theme="dark";
themeIcon.setAttribute("data-lucide","sun");
}
else{
localStorage.theme="light";
themeIcon.setAttribute("data-lucide","moon");
}
lucide.createIcons();
});


// المشاااعرر

moodButtons.forEach(btn=>{
btn.addEventListener("click",()=>{
moodMessage.textContent=btn.dataset.message;
moodMessage.classList.remove("hidden");
});
});


// إضافة مهمة جديدةة
taskForm.addEventListener("submit",(e)=>{
e.preventDefault();
const text=taskInput.value.trim();
if(!text)return;
tasks.push({id:Date.now(),title:text,completed:false
});
localStorage.setItem("tasks",JSON.stringify(tasks));
taskInput.value="";
renderTasks();
});

// عرض المهام
function renderTasks(){
taskList.innerHTML="";
emptyMessage.classList.toggle("hidden",tasks.length>0);
tasks.forEach(task=>{
const li=document.createElement("li");
li.className=` bg-white dark:bg-slate-800 rounded-3xl p-5 shadow flex justify-between items-center transition`;
li.innerHTML=`
<div class="flex gap-4 items-center">
<button class="complete-btn w-9 h-9 rounded-full border border-pink-300 hover:bg-pink-100 transition">
${task.completed?"✓":"○"}
</button>

<span class="${task.completed ?
"line-through text-gray-400":""}">
${task.title}
</span>
</div>

<button class="delete-btn text-xl hover:scale-110 transition">
🗑
</button>
`;

taskList.appendChild(li);

// إنهاااء المهمة
li.querySelector(".complete-btn").onclick=()=>{
task.completed=!task.completed;
localStorage.setItem("tasks", JSON.stringify(tasks));
renderTasks();
};


// حذف المهمة
li.querySelector(".delete-btn").onclick=()=>{
tasks=tasks.filter(t=>t.id!==task.id);
localStorage.setItem("tasks", JSON.stringify(tasks));
renderTasks();
};
});
updateStats();
}


// تحديث الإحصائيات
function updateStats(){
const completed=tasks.filter(t=>t.completed).length;
taskCounter.textContent=tasks.length;
const percent=tasks.length===0?0:
Math.round(completed/tasks.length*100);
progressText.textContent=percent+"%";
progressBar.style.width=percent+"%";
}
renderTasks();