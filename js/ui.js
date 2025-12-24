document.addEventListener("DOMContentLoaded", () => {
  // Init Materialize components
  M.Sidenav.init(document.querySelectorAll(".sidenav"));

  // LEFT sidenav (Add post)
  const leftMenu = document.querySelector("#add-post-menu");
  M.Sidenav.init(leftMenu, {
    edge: "left",
  });

  // RIGHT sidenav (Pages)
  const rightMenu = document.querySelector("#pages-menu");
  M.Sidenav.init(rightMenu, {
    edge: "right",
  });

  loadPosts();

  document.getElementById("addPostBtn").addEventListener("click", addPost);
});

function loadPosts() {
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
    .then((res) => res.json())
    .then((posts) => renderPosts(posts))
    .catch((err) => console.error(err));
}

function renderPosts(posts) {
  const container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach((post) => {
    container.innerHTML += `
     <div class="col s12">
        <div class="card">
          <div class="card-content">
            <span class="card-title">${post.title}</span>
            <p>${post.body}</p>
          </div>
        </div>
      </div>
    `;
  });
}

function addPost() {
  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;

  if (!title || !body) {
    M.toast({ html: "Fill all fields" });
    return;
  }

  const post = { title, body };

  renderPosts([post]);
  M.toast({ html: "Post added (locally)" });
}
