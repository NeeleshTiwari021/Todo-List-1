let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addbtn");
let taskList = document.getElementById("taskList");

function addTask(){
    const taskText = input.value.trim();
    if(taskText === ""){
        alert("Please Enter a Task");
        return;
    }

    const li = document.createElement("li");
    li.innerText = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", (e)=>{
        e.stopPropagation(); // prevents Toggle
        li.remove();
    })

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    input.value = "";
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", (e)=>{
    if(e.key === "Enter"){
        addTask();
    }
})

