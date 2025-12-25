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

  //   document.querySelectorAll("[data-page]").forEach((link) => {
  //     link.addEventListener("click", (e) => {
  //       e.preventDefault();
  //       loadPage(link.dataset.page);
  //       M.Sidenav.getInstance(pagesMenu).close();
  //     });
  //   });

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-page]");
    if (!link) return;

    e.preventDefault();
    const page = link.dataset.page;

    loadPage(page);
    console.log(page);

    const pagesMenu = M.Sidenav.getInstance(document.querySelector("#pages-menu"));
    if (pagesMenu) pagesMenu.close();
  });

  loadPage("posts");

  //   loadPosts();

  //   document.getElementById("addPostBtn").addEventListener("click", addPost);
});

function loadPage(page) {
  fetch(`pages/${page}.html`)
    .then((res) => res.text())
    .then((html) => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const main = doc.querySelector("main");
      document.getElementById("app").innerHTML = main.innerHTML;

      if (page === "posts") loadPosts();
    });
}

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
