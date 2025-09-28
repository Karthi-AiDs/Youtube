document.getElementById("userForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name && email) {
        let table = document.getElementById("userTable");
        let newRow = table.insertRow();
        newRow.insertCell(0).innerText = name;
        newRow.insertCell(1).innerText = email;

        this.reset();
    } else {
        alert("Please fill out all fields.");
    }
});
