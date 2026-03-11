
const statuses = {
    done: "Done",
    to_do: "To do",
    in_progress: "In Progress"
}

const ToDoList = {
    "Buy dog": statuses.done,
    "Eat something": statuses.to_do,
    "Take a walk": statuses.in_progress,
}

function addTask(list, newTaskName, statut) {
    if (statut !== statuses.done &&
        statut !== statuses.to_do &&
        statut !== statuses.in_progress) {
        console.log("Invalid status,choose: To do or Done or In progress")
        return
    }
    if (newTaskName.length > 50) {
        console.log("Seleceted name is too long, choose another one")
    } else {
        list[newTaskName] = statut
    }

}

function changeStatus(list, changingTaskName, newStatus) {
    if (newStatus !== statuses.done &&
        newStatus !== statuses.to_do &&
        newStatus !== statuses.in_progress) {
        console.log("Invalid status,choose: To do or Done or In progress")
        return
    }
    for (let task in list) {
        if (task.toLowerCase() === changingTaskName.toLowerCase()) {
            list[task] = newStatus
            return
        }
        
    }
    console.log(`Task not found, please add the task first`)
}
function showList(list) {
    for (let task in list) {
        if (typeof list[task] === "string") {
            console.log(`${task}: ${list[task]}`)
        }

    }
}
function deleteTask(list, deletingTaskName) {
    for (let task in list) {
        if (task.toLowerCase() === deletingTaskName.toLowerCase()) {
            delete list[task]
            return
        }
    }
    console.log(`Task not found, please add the task first`)
}





addTask(ToDoList, "ping", statuses.in_progress)
showList(ToDoList)
console.log("--------------")
addTask(ToDoList,"jjdkjffhsjkdfhskdjfhaklsjfdfhaskljdhfdhkalsdhffaklsjdfhhkslajdhfhhkslajdhfhhklsajdfhklsadffhklsakjdfhlsakdjhsklakdffskljadlfhsalkdjhflaksjdfldhlksaljdfhksajdlf",statuses.in_progress)
console.log("--------------")
addTask(ToDoList,"Have a walk","completed")
console.log("--------------")
changeStatus(ToDoList,"Take a walk", statuses.done)
showList(ToDoList)
console.log("--------------")

deleteTask(ToDoList, "ping")
showList(ToDoList)
