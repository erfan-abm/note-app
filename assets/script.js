const textInput = document.getElementById("textInput")
const addBtn = document.querySelector(".addBtn")
const noteList = document.querySelector(".noteList")

let notes = JSON.parse(localStorage.getItem("notes")) || [];


addBtn.addEventListener("click", ()=> {
    const text = textInput.value.trim();
    if (text) {
        notes.push(text);
        saveNote();
        renderNote();
        textInput.value = "";
    }
});

function saveNote(){
    localStorage.setItem("notes",JSON.stringify(notes))
};

function renderNote(){
    noteList.innerHTML = "";
    notes.forEach((note,index) => {
        const noteDiv =
        document.createElement("div");
        noteDiv.innerText = note;
        noteDiv.classList.add("note")

        const deleteBtn =
        document.createElement("button");
        deleteBtn.innerText = "حذف";
        deleteBtn.classList.add("deletenote")
        deleteBtn.addEventListener("click", () =>{
            notes.splice(index, 1);
            saveNote()
            renderNote()
        });

        noteDiv.appendChild(deleteBtn);
        noteList.appendChild(noteDiv);
    });
}

renderNote();
