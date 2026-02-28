// script.js

// Select Elements
const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const itemList = document.getElementById("itemList");
const clearBtn = document.getElementById("clearBtn");
const itemCount = document.getElementById("itemCount");

// Function to update the counter (Task 6)
function updateCounter() {
  const totalItems = itemList.children.length; // [cite: 195]
  itemCount.textContent = `Total Items: ${totalItems}`; // [cite: 196-198]
}

// Task 1 & 2: Create and Prevent Empty Items
addBtn.addEventListener("click", function () {
  const text = itemInput.value.trim();

  // Check if empty [cite: 175-178]
  if (text === "") {
    alert("Item cannot be empty");
    return;
  }

  // Create element [cite: 201]
  const li = document.createElement("li");
  li.textContent = text; // [cite: 171-172]

  // Append to list [cite: 173, 202]
  itemList.appendChild(li);

  // Clear input and update counter
  itemInput.value = "";
  updateCounter();
});

// Task 3 & 4: Event Delegation (Delete and Toggle Completed)
// We add the listener to the UL instead of individual LIs
itemList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    // Task 3: Remove item on click [cite: 180-181, 203]
    event.target.remove();
    updateCounter();
  }
});

itemList.addEventListener("dblclick", function (event) {
  if (event.target.tagName === "LI") {
    // Task 4: Toggle completed class on double click [cite: 184-186, 206]
    event.target.classList.toggle("completed");
  }
});

// Task 5: Clear All Items [cite: 188-192]
clearBtn.addEventListener("click", function () {
  itemList.innerHTML = ""; // Removes all list items
  updateCounter();
});
