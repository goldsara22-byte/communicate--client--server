let server = document.createElement("my-server");//יוצר סרבר
document.body.appendChild(server);

function clearInput() {
    document.getElementById("user_name").value = "";//מנקה את הכפתור עם הusername 
}

let add_users_btn = document.getElementById("Add_users");//עושה שבכל לחיצה יעשה user חדש ורק אם הוא מילא שם משתמש
add_users_btn.addEventListener('click', () => AddClient());

function AddClient() {
    let user_name = document.getElementById("user_name").value.trim();
    if (user_name === "") {
        return;
    }
    let new_client = document.createElement("my-client");
    document.body.appendChild(new_client);
}