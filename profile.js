let currentUser = localStorage.getItem("currentUser");
if (!currentUser) window.location.href = "login.html";

document.getElementById("profileName").textContent = currentUser;


function loadProfilePosts() {
    let allPosts = JSON.parse(localStorage.getItem("posts") || "[]");
    let myPosts = allPosts.filter(p => p.user === currentUser);

    let container = document.getElementById("profilePosts");
    container.innerHTML = "";

    myPosts.forEach(post => {
        container.innerHTML += `
            <div class="bg-white p-4 shadow rounded-xl mb-4">
                
                <p class="font-bold text-blue-600">${post.user}</p>
                <p class="text-gray-700 mt-1">${post.text}</p>

                ${post.image ? 
                    `<img src="${post.image}" class="mt-3 rounded-lg border" />`
                : ""}

                <div class="flex gap-2 mt-3">
                    <button onclick="editPost(${post.id})"
                        class="bg-yellow-500 text-white px-3 py-1 rounded-lg">Edit</button>

                    <button onclick="deleteProfilePost(${post.id})"
                        class="bg-red-600 text-white px-3 py-1 rounded-lg">Delete</button>
                </div>
            </div>
        `;
    });
}

loadProfilePosts();


function addProfilePost() {
    let text = document.getElementById("profilePostInput").value.trim();
    let imageFile = document.getElementById("profileImageInput").files[0];

    if (!text && !imageFile) {
        return alert("Write something or upload an image!");
    }

    if (imageFile) {
        let reader = new FileReader();
        reader.onload = function (e) {
            saveProfilePost(text, e.target.result);
        };
        reader.readAsDataURL(imageFile);
    } else {
        saveProfilePost(text, null);
    }
}

function saveProfilePost(text, imageURL) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.unshift({
        id: Date.now(),
        user: currentUser,
        text,
        image: imageURL,
        likes: 0,
        likedBy: [],
        createdAt: Date.now()
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    document.getElementById("profilePostInput").value = "";
    document.getElementById("profileImageInput").value = "";

    loadProfilePosts();
}


function editPost(id) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    let post = posts.find(p => p.id === id);

    let newText = prompt("Edit your post:", post.text);
    if (!newText) return;

    post.text = newText;
    localStorage.setItem("posts", JSON.stringify(posts));
    loadProfilePosts();
}


function deleteProfilePost(id) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem("posts", JSON.stringify(posts));
    loadProfilePosts();
}


function logout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}
