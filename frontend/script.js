console.log("Notes Sharing Platform JavaScript is connected!");


// ==========================================
// 1. SIGN UP BUTTON
// ==========================================

const signupButton = document.querySelector(".btn-signup");

signupButton.addEventListener("click", function () {

    alert("Welcome to NotesShare!");

});


// ==========================================
// 2. NOTES DATA
// ==========================================

// We will get the notes from MongoDB.
// At the beginning, this array is empty.

let notes = [];


// Find the HTML element with class "notes-grid"

const notesContainer = document.querySelector(".notes-grid");


// Find the search input

const searchInput = document.querySelector("#searchInput");


// ==========================================
// 3. DISPLAY NOTES
// ==========================================

function displayNotes(notesToDisplay) {

    // Convert every note object into an HTML card

    const noteCards = notesToDisplay.map(function(note) {

        return `
            <div class="note-card">

                <span class="badge">
                    ${note.subject}
                </span>

                <h3 class="note-subject">
                    ${note.title}
                </h3>

                <p class="note-info">
                    <strong>Semester:</strong> 
                    ${note.semester}
                </p>

                <p class="note-info">
                    <strong>Uploader:</strong> 
                    ${note.uploader}
                </p>

                <a href="#" class="btn btn-download">
                    Download PDF
                </a>

            </div>
        `;

    });


    // Put all generated cards inside notes-grid

    notesContainer.innerHTML = noteCards.join("");

}


// ==========================================
// 4. LOAD NOTES FROM MONGODB
// ==========================================

async function loadNotes() {

    try {

        // Ask our backend for all notes

        const response = await fetch(
            "https://backend-sharing-gpsh.onrender.com/api/notes"
        );


        // Convert response into JavaScript data

        const data = await response.json();


        // Store MongoDB notes inside our notes array

        notes = data;


        console.log("Notes from MongoDB:", notes);


        // Display the notes on the webpage

        displayNotes(notes);

    }

    catch (error) {

        console.log("Error loading notes:", error);

    }

}


// Load notes when the page starts

loadNotes();


// ==========================================
// 5. SEARCH NOTES
// ==========================================

searchInput.addEventListener("input", function() {

    // Get what the user typed

    const searchText = searchInput.value.toLowerCase();


    // Search inside our MongoDB notes

    const filteredNotes = notes.filter(function(note) {

        return (

            note.title.toLowerCase().includes(searchText) ||

            note.subject.toLowerCase().includes(searchText) ||

            note.semester.toLowerCase().includes(searchText) ||

            note.uploader.toLowerCase().includes(searchText)

        );

    });


    // Display filtered notes

    displayNotes(filteredNotes);

});


// ==========================================
// 6. CATEGORY FILTER
// ==========================================

const categoryCards = document.querySelectorAll(".category-card");


categoryCards.forEach(function(categoryCard) {

    categoryCard.addEventListener("click", function(event) {

        // Stop the link from changing the page

        event.preventDefault();


        // Get selected category

        const selectedCategory =
            categoryCard.dataset.category;


        console.log(
            "Selected category:",
            selectedCategory
        );


        // Find notes belonging to that category

        const filteredNotes = notes.filter(function(note) {

            return note.subject === selectedCategory;

        });


        // Display filtered notes

        displayNotes(filteredNotes);

    });

});


// ==========================================
// 7. UPLOAD NOTE
// ==========================================

const uploadForm = document.querySelector("#uploadForm");


uploadForm.addEventListener("submit", function(event) {

    // Stop the form from refreshing the page

    event.preventDefault();


    // Get values from the form

    const title =
        document.querySelector("#noteTitle").value;

    const subject =
        document.querySelector("#noteSubject").value;

    const semester =
        document.querySelector("#noteSemester").value;

    const uploader =
        document.querySelector("#uploaderName").value;


    // Create a note object

    const newNote = {

        title: title,

        subject: subject,

        semester: semester,

        uploader: uploader

    };


    console.log("Sending note:", newNote);


    // Send note to backend.
    //yuppp
    
    fetch("https://backend-sharing-gpsh.onrender.com/api/notes", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(newNote)

    })


    .then(function(response) {

        return response.json();

    })


    .then(function(data) {

        console.log("Note added to MongoDB:", data);


        // Clear the form

        uploadForm.reset();


        // Load the latest notes from MongoDB

        loadNotes();


        // Tell user that upload was successful

        alert("Note uploaded successfully!");

    })


    .catch(function(error) {

        console.log("Error uploading note:", error);

        alert("Something went wrong while uploading the note.");

    });

});