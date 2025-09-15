document.addEventListener("DOMContentLoaded", loadNotes);

function addNote() {
    let noteInput = document.getElementById("noteInput");
    let notesList = document.getElementById("notesList");

    if (noteInput.value.trim() === "") {
        alert("Please enter a note!");
        return;
    }

    let noteText = noteInput.value.trim();
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = noteText;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "delete";
    deleteBtn.onclick = function() {
        notesList.removeChild(li);
        saveNotes();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    notesList.appendChild(li);

    noteInput.value = "";
    saveNotes();
}

function saveNotes() {
    let notes = [];
    document.querySelectorAll("#notesList li span").forEach(note => {
        notes.push(note.textContent);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
    let savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    let notesList = document.getElementById("notesList");

    savedNotes.forEach(note => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = note;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.className = "delete";
        deleteBtn.onclick = function() {
            notesList.removeChild(li);
            saveNotes();
        };

        li.appendChild(span);
        li.appendChild(deleteBtn);
        notesList.appendChild(li);
    });
}
