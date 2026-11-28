const fs = require("fs");

/*Create a Task Object and Access Object Properties*/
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

/*Multiple Tasks*/

const tasks = [
    {
        id: 1,
        title: "Studying JavaScript",
        completed:false
    },
    {
        id: 2,
        title: "Practice function",
        completed:true
    },
    {
        id: 3,
        title: "Doing household chores",
        completed:true
    }
]

//Display tasks
console.log(tasks);

//Print title of first task
console.log(tasks[0].title);

//Print title of third task
console.log(tasks[2].title);

//Print number of tasks in the Array
console.log(tasks.length);

//Create function to add new Task
function addTask(title){
    const task = {
        id: tasks.length + 1,
        title: title,
        completed: false
    };

    //Add new task to the Array
    tasks.push(task)
}

addTask("Practice Coding");
addTask("Build a Task Project");

console.log(tasks);

//Create function to list all Tasks
function listTask(array) {
    array.forEach(function (value){
       console.log(value.id); 
       console.log(value.title); 
       console.log(value.completed);
    });
}

listTask(tasks);

//Create a function to mark a task completed
function completeTask(id) {
    const task = tasks.find(function(value) {
        return value.id === id;
    })

    //Check whether a task exist
    if(task) {
        task.completed = true;
        console.log(task.title + " has been completed!");
    } else{
        console.log("Task not found");
    }
}

completeTask(1);

//Create a function that deletes task
function deleteTask(id) {
    const task = tasks.findIndex(function(value) {
        return value.id === id;
    })
   
    //Check whether a task exist
    if(task !== -1) {
        const title = tasks[task].title;
        tasks.splice(task, 1);
        console.log(title + " has been removed");
    } else {
        console.log("task not found");
    }
}

deleteTask(1);

//Create a function to search Task
function searchTaskTitle(title) {
    const task = tasks.filter(function(value) {
        return value.title.toLowerCase().includes(title.toLowerCase());
    })

     //Check whether a task exist
    if(task.length > 0) {
        console.log("Tasks found:");

        task.forEach(function(value){
            console.log(value.id);
            console.log(value.title);
            console.log(value.completed);
        })
    } else {
        console.log("Task not found");
    }
}

searchTaskTitle("practice");

//Create function to save and load task

function saveTasks() {
    fs.writeFileSync("tasks.json", JSON.stringify(tasks));
    console.log("Task saved successfully");
}

saveTasks();

function loadTasks() {
    if(fs.existsSync("tasks.json")) {
        const data = fs.readFileSync("tasks.json", "utf8");
        const savedTasks = JSON.parse(data);

        tasks.splice(0, tasks.length, ...savedTasks);

        console.log("Task loaded successfully!");
    } else {
        console.log("No saved task found.");
    }
}

loadTasks();