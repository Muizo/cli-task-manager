/*Create a Task Object 
and Access Object Properties*/
const task = {
    id: 1,
    title: "Study JavaScript",
    completed: false
}

//Display task 
console.log(task);

//Print task title
console.log(task.title);

//Print whether task is completed
console.log(task.completed);

//Mark task as completed
task.completed = true;

//Display task
console.log(task);

