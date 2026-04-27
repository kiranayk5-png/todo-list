const addTodoBtn = document.getElementById('addTodoBtn')
const inputTag = document.getElementById('todoInput')
const todoListUl = document.getElementById('todoList')
const remainingCountSpan = document.getElementById('remaining-count')
const clearCompletedBtn = document.getElementById('clearCompletedBtn')
const filterBtns = document.querySelectorAll(".filter-btn")

let currentFilter = "all"

let todoText;
let todos = [];
let todoString = localStorage.getItem('todos')

if (todoString) {
    todos = JSON.parse(todoString)
    remainingCountSpan.innerHTML = todos.filter((item) => item.isCompleted != true).length;
}

const populateTodos = () => {
    let string = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.isCompleted)
    } else if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.isCompleted)
    }

    for (const todo of filteredTodos) {
        string += `<li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
                    <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}>
                    <span class="todo-text">${todo.title}</span>
                    <button class="delete-btn">×</button>
                </li>`
    }

    todoListUl.innerHTML = string

    // checkbox toggle
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")
    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {

            if (e.target.checked) {
                element.parentNode.classList.add("completed")

                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    return todo
                })
            } else {
                element.parentNode.classList.remove("completed")

                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    return todo
                })
            }

            remainingCountSpan.innerHTML = todos.filter((item) => item.isCompleted != true).length;
            localStorage.setItem("todos", JSON.stringify(todos))
        })
    })

    // delete
    let deleteBtns = document.querySelectorAll(".delete-btn")
    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {
            const confirmation = confirm("Are you sure you want to delete this todo?")
            if (confirmation) {
                todos = todos.filter((todo) => todo.id != e.target.parentNode.id)
                remainingCountSpan.innerHTML = todos.filter((item) => item.isCompleted != true).length;
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodos()
            }
        })
    })
}

// clear completed
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter((todo) => todo.isCompleted == false)
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

// filter buttons
filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter

        filterBtns.forEach(b => b.classList.remove("active"))
        btn.classList.add("active")

        populateTodos()
    })
})

// add todo
addTodoBtn.addEventListener('click', () => {

    todoText = inputTag.value

    if (todoText.trim().length < 4) {
        alert("you cannot add a todo that small!")
        return
    }

    inputTag.value = ""

    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }

    todos.push(todo)

    remainingCountSpan.innerHTML = todos.filter((item) => item.isCompleted != true).length;
    localStorage.setItem('todos', JSON.stringify(todos))
    populateTodos()
})

// ✅ ENTER KEY FEATURE (added only this)
inputTag.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodoBtn.click();
    }
})

populateTodos()