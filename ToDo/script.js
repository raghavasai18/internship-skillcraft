const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`

        <div>

        <strong>${task.name}</strong><br>

        ${task.date} ${task.time}

        </div>

        <div class="actions">

        <button onclick="completeTask(${index})">✔</button>

        <button onclick="editTask(${index})">Edit</button>

        <button onclick="deleteTask(${index})">Delete</button>

        </div>

        `;

        taskList.appendChild(li);

    });

}

document.getElementById("addTask").onclick=function(){

    if(taskInput.value===""){

        alert("Enter a task");

        return;

    }

    tasks.push({

        name:taskInput.value,

        date:taskDate.value,

        time:taskTime.value,

        completed:false

    });

    saveTasks();

    renderTasks();

    taskInput.value="";
    taskDate.value="";
    taskTime.value="";

};

function completeTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    renderTasks();

}

function editTask(index){

    const newTask=prompt("Edit Task",tasks[index].name);

    if(newTask){

        tasks[index].name=newTask;

        saveTasks();

        renderTasks();

    }

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

renderTasks();