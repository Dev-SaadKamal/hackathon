
let Name = document.getElementById("Name")
let Email = document.getElementById("Email")
let Password = document.getElementById("Password")
let consirmPassword = document.getElementById("confirmPassword")

const lg_email = document.getElementById("loginEmail");
const lg_password = document.getElementById("loginPassword");


let signup = () => {
    if (Password.value !== consirmPassword.value) {
        alert("Password not match!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const newUser = {
        name: Name.value,
        email: Email.value,
        password: Password.value
    };

    let already = users.find(u => u.email === newUser.email);
    if (already) {
        alert("Email already taken!");
        return;
    }

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem("currentUser", newUser.name);

    alert("Signup Successful!");
    window.location.replace("index.html");
};



let login = () => {
    const email = lg_email.value.trim();
    const password = lg_password.value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let savedUser = users.find(u => u.email === email && u.password === password);

    if (!savedUser) {
        alert("Incorrect email or password");
        return;
    }

    alert("Login successful!");

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", savedUser.name);

    window.location.href = "index.html";
};



let logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");

    alert("Logged Out!");
    window.location.href = "login.html";
};


let posts = JSON.parse(localStorage.getItem("posts")) || [];


function showPosts() {
    let searchText = document.getElementById("searchInput").value.toLowerCase();
    let sortType = localStorage.getItem("sortType") || "newest";
    let currentUser = localStorage.getItem("currentUser");
    let container = document.getElementById("postContainer");

    container.innerHTML = "";

    let filtered = posts.filter(p => p.text.toLowerCase().includes(searchText));

    if (sortType === "newest") {
        filtered.sort((a, b) => b.id - a.id);
    } else {
        filtered.sort((a, b) => a.id - b.id);
    }

    filtered.forEach(p => {
        container.innerHTML += `
            <div class="bg-white p-4 shadow rounded-lg mb-4">

                ${p.image ? `<img src="${p.image}" class="w-full rounded mb-3"/>` : ""}

                <p class="text-gray-800">${p.text}</p>

                <div class="flex gap-2 mt-3">

                <button onclick="toggleLike(${p.id})" class="px-3 py-1 rounded-lg text-sm ${p.likedBy.includes(currentUser) ? 'bg-red-500 text-white' : 'bg-gray-200'}"> ❤️ ${p.likes} </button>
                </div>

                <div class="flex justify-between items-center mt-3">
                    ${
                        p.user === currentUser
                        ? `<button onclick="deletePost(${p.id})"
                            class="bg-red-600 text-white px-3 py-1 rounded-lg text-sm">
                            Delete
                          </button>`
                        : ""
                    }
                </div>

                <p class="text-xs text-gray-500 mt-2">Posted by: ${p.user}</p>
            </div>
        `;
    });
}

showPosts();



function toggleLike(id) { let currentUser = localStorage.getItem("currentUser"); posts = posts.map(p => { if (p.id === id) { if (p.likedBy.includes(currentUser)) { p.likedBy = p.likedBy.filter(u => u !== currentUser); p.likes--; } else { p.likedBy.push(currentUser); p.likes++; } } return p; }); localStorage.setItem("posts", JSON.stringify(posts)); showPosts(); } 


function deletePost(id) {
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem("posts", JSON.stringify(posts));
    showPosts();
}


function sortPosts(value) {
    localStorage.setItem("sortType", value);
    showPosts();
}


function searchPosts() {
    showPosts();
}
