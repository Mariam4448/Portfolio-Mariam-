const text = "💡 Creativity is my code. I’m a Front-End Developer who turns ideas into interactive, beautiful, and functional websites 🚀.";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      document.getElementById("creative-text").innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50); // سرعة الكتابة
    }
  }
  window.onload = typeWriter;
    // To-Do List Script
    function addTask() {
      const taskInput = document.getElementById("taskInput");
      const taskList = document.getElementById("taskList");
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      const li = document.createElement("li");
      li.textContent = taskText;

      const actions = document.createElement("div");
      actions.classList.add("actions");

      const completeBtn = document.createElement("button");
      completeBtn.innerHTML = "✅";
      completeBtn.onclick = () => {
        li.classList.toggle("completed");
      };

      const deleteBtn = document.createElement("button");
      deleteBtn.innerHTML = "❌";
      deleteBtn.onclick = () => {
        taskList.removeChild(li);
      };

      actions.appendChild(completeBtn);
      actions.appendChild(deleteBtn);
      li.appendChild(actions);

      taskList.appendChild(li);
      taskInput.value = "";
    }