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
var taskListContainer = document.getElementById("taskListContainer");

// Load tasks from Firebase on page load
function loadTasks() {
  database.ref("tasks").on("value", function(snapshot) {
    taskListContainer.innerHTML = ""; // Clear UI
    snapshot.forEach(function(childSnapshot) {
      var taskId = childSnapshot.key;
      var taskText = childSnapshot.val().text;
      createTaskElement(taskText, taskId);
    });
  });
}

// Create task element in UI
function createTaskElement(text, id) {
  var listItem = document.createElement("li");

  // Task text
  var listText = document.createTextNode(text);
  listItem.appendChild(listText);

  // Remove button
  var removeBtn = document.createElement("button");
  removeBtn.className = "removeButton";
  removeBtn.appendChild(document.createTextNode("REMOVE"));
  removeBtn.onclick = function() { removeTask(id); };
  listItem.appendChild(removeBtn);

  // Modify button
  var modifyBtn = document.createElement("button");
  modifyBtn.className = "modifyButton";
  modifyBtn.appendChild(document.createTextNode("MODIFY"));
  modifyBtn.onclick = function() { editTask(id); };
  listItem.appendChild(modifyBtn);

  taskListContainer.appendChild(listItem);
}

// Add new task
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

// Remove a single task
function removeTask(id) {
  database.ref("tasks/" + id).remove();
}

// Edit a task
function editTask(id) {
  var newValue = prompt("Enter new task:");
  if (newValue) {
    database.ref("tasks/" + id).update({
      text: newValue
    });
  }
}

// Clear all tasks
function clearAllTasks() {
  database.ref("tasks").remove();
}

// Initial load
loadTasks();
