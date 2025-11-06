// Firebase v8.3.3 initialization
var firebaseConfig = {
    apiKey: "AIzaSyDGKHJFIDTjotjgA70vXrVe7yDN-RtBG2c", 
    authDomain: "todoapplication-4af5f.firebaseapp.com",
    databaseURL: "https://todoapplication-4af5f-default-rtdb.firebaseio.com",
    projectId: "todoapplication-4af5f",
    storageBucket: "todoapplication-4af5f.appspot.com",
    messagingSenderId: "335508142437",
    appId: "1:335508142437:web:8fc2697ef0919539e7898c",
    measurementId: "G-QT8QCCYGM0"
};

firebase.initializeApp(firebaseConfig);
var database = firebase.database();

function loadTasks() {
    var taskListContainer = document.getElementById("taskListContainer"); 
    
    if (!taskListContainer) {
        console.error("Error: taskListContainer element not found in HTML!");
        return; 
    }

    database.ref("tasks").on("value", function(snapshot) {
        taskListContainer.innerHTML = "";
        snapshot.forEach(function(childSnapshot) {
            var taskId = childSnapshot.key;
            var taskText = childSnapshot.val().text;
            createTaskElement(taskText, taskId, taskListContainer);
        });
    });
}

function createTaskElement(text, id, container) {
    var listItem = document.createElement("li");

    var listText = document.createTextNode(text);
    listItem.appendChild(listText);

    var removeBtn = document.createElement("button");
    removeBtn.className = "removeButton";
    removeBtn.appendChild(document.createTextNode("REMOVE"));
    removeBtn.onclick = function() { removeTask(id); };
    listItem.appendChild(removeBtn);

    var modifyBtn = document.createElement("button");
    modifyBtn.className = "modifyButton";
    modifyBtn.appendChild(document.createTextNode("MODIFY"));
    modifyBtn.onclick = function() { editTask(id); };
    listItem.appendChild(modifyBtn);

    container.appendChild(listItem);
}

function addTask() {
    var taskInput = document.getElementById("taskInputField");
    if (taskInput.value) {
        var newTaskRef = database.ref("tasks").push();
        newTaskRef.set({
            text: taskInput.value
        });
        taskInput.value = "";
    } else {
        alert("Please enter a task first!");
    }
}

function removeTask(id) {
    database.ref("tasks/" + id).remove();
}

function editTask(id) {
    var newValue = prompt("Enter new task:");
    if (newValue) {
        database.ref("tasks/" + id).update({
            text: newValue
        });
    }
}

function clearAllTasks() {
    database.ref("tasks").remove();
}

// Ensure loadTasks runs after HTML is fully loaded
document.addEventListener('DOMContentLoaded', loadTasks);