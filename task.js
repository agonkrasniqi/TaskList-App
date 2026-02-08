function addTask(){

    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();


    if (taskText === "") return;

    const list = document.getElementById("taskList");
    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.onclick = () => li.remove();

    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = "";
}

document.getElementById("taskInput").addEventListener("keyup", function(event){
  if(event.key === "Enter"){
    addTask();
  }
});
