let myLibrary = []
const displayLibrary = document.querySelector('#library')
const form = document.querySelector('#form')

class Book {
    constructor(title, author, pages, id, read) {
        this.title = title
        this.author = author
        this.pages = pages
        this.id = id
        this.read = read
    }
    toggleReadStatus() {
        this.read = !this.read
    }
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, crypto.randomUUID(), read)
    myLibrary.push(book)
}

function displayBooks() {
    displayLibrary.innerHTML = ''
    for (let book of myLibrary) {
        let item = document.createElement('li')
        let removeBtn = document.createElement('button')
        let toggleBtn = document.createElement('button')
        item.textContent = `${book.title} by ${book.author}, ${book.pages} pages, id: ${book.id}, ${book.read == true ? "Already read" : "Not read yet"}`
        removeBtn.textContent = "Remove"
        removeBtn.id = book.id
        removeBtn.classList.add('removeBtn')
        toggleBtn.textContent = "Toggle Read Status"
        toggleBtn.id = book.id
        toggleBtn.classList.add('toggleBtn')
        displayLibrary.appendChild(item)
        item.appendChild(removeBtn)
        item.appendChild(toggleBtn)
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault()
    let readStatus
    console.log(e.target[3].value)
    if (e.target[3].value == "true") {
        readStatus = true
    } else {
        readStatus = false
    }
    console.log(readStatus)
    addBookToLibrary(e.target[0].value, e.target[1].value, e.target[2].value, readStatus)
    displayBooks()
    form.reset()
})

displayLibrary.addEventListener('click', (e) => {
    if (e.target.classList.contains('removeBtn')) {
        let removeId = e.target.id
        myLibrary = myLibrary.filter((obj) => obj.id != removeId)
        displayBooks()
    } else if (e.target.classList.contains('toggleBtn')) {
        let toggleId = e.target.id
        for (let book of myLibrary) {
            if (book.id == toggleId) {
                book.toggleReadStatus()
                displayBooks()
                break
            }
        }
    } else {
        return
    }
})