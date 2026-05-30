const studyTasks = document.querySelectorAll(".task-item");

const taskColumns = document.querySelectorAll(".task-column");

let selectedTask = null;



studyTasks.forEach((task) => {

  task.addEventListener("dragstart", startDragging);

  task.addEventListener("dragend", finishDragging);

});



taskColumns.forEach((column) => {

  column.addEventListener("dragover", allowTaskDrop);

  column.addEventListener("dragenter", highlightColumn);

  column.addEventListener("dragleave", removeHighlight);

  column.addEventListener("drop", dropTask);

});



function startDragging(){

  selectedTask = this;

  this.classList.add("dragging-task");

}



function finishDragging(){

  this.classList.remove("dragging-task");

}



function allowTaskDrop(event){

  event.preventDefault();

}



function highlightColumn(event){

  event.preventDefault();

  this.classList.add("active-column");

}



function removeHighlight(){

  this.classList.remove("active-column");

}



function dropTask(){

  this.appendChild(selectedTask);

  this.classList.remove("active-column");

}