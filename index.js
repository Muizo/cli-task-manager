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



