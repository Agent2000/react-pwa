document.addEventListener("DOMContentLoaded", () => {
  M.Sidenav.init(document.querySelectorAll(".sidenav"));

  const left = document.querySelector("#add-post-menu");
  const pages = document.querySelector("#pages-menu");
  const details = document.querySelector("#details-menu");

  if (left) M.Sidenav.init(left, { edge: "left" });
  if (pages) M.Sidenav.init(pages, { edge: "right" });
  if (details) M.Sidenav.init(details, { edge: "right" });

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-page]");
    if (!link) return;

    e.preventDefault();
    const page = link.dataset.page;
    const category = link.dataset.category || null;

    loadPage(page, category);

    const pagesMenu = M.Sidenav.getInstance(document.querySelector("#pages-menu"));
    if (pagesMenu) pagesMenu.close();
  });

  loadPage("posts");
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".details-btn");
  if (!btn) return;

  e.preventDefault();

  const category = btn.dataset.category;
  const id = btn.dataset.id;

  loadDetails(category, id);
});

function loadPage(page, category) {
  fetch(`pages/${page}.html`)
    .then((res) => res.text())
    .then((html) => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const main = doc.querySelector("main");
      document.getElementById("app").innerHTML = main.innerHTML;

      if (page === "posts") loadPosts(category);
    });
}

function loadPosts(category = "character") {
  fetch(`https://rickandmortyapi.com/api/${category}`)
    .then((res) => res.json())
    .then((posts) => renderPosts(posts.results, category))
    .catch((err) => console.error(err));
}

function loadDetails(category, id) {
  fetch(`https://rickandmortyapi.com/api/${category}/${id}`)
    .then((res) => res.json())
    .then((data) => {
      renderDetails(category, data);

      const sidenav = M.Sidenav.getInstance(document.querySelector("#details-menu"));
      sidenav.open();
    })
    .catch(() => {
      document.getElementById("details-content").innerHTML = "<p>Error loading details</p>";
    });
}

function renderDetails(category, data) {
  const title = document.getElementById("details-title");
  const content = document.getElementById("details-content");
  title.textContent = data.name;
  content.innerHTML = "";
  if (category === "location") {
    content.innerHTML = `
        <p><b>Type:</b> ${data.type}</p>
        <p><b>Dimension:</b> ${data.dimension}</p>
        <p><b>Residents:</b> ${data.residents.length}</p>
      `;
  }
  if (category === "character") {
    content.innerHTML = `
        <img src="${data.image}" class="responsive-img">
        <p><b>Status:</b> ${data.status}</p>
        <p><b>Species:</b> ${data.species}</p>
        <p><b>Gender:</b> ${data.gender}</p>
        <p><b>Origin:</b> ${data.origin.name}</p>
      `;
  }
  if (category === "episode") {
    content.innerHTML = `
        <p><b>Episode:</b> ${data.episode}</p>
        <p><b>Air date:</b> ${data.air_date}</p>
        <p><b>Characters:</b> ${data.characters.length}</p>
      `;
  }
}

function renderPosts(posts, category) {
  const container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach((post) => {
    container.innerHTML += `
     <div class="col s12">
        <div class="card">
          <div class="card-content">
            <span class="card-title">${post.name} </span>
            <p>${post?.status || post?.air_date || post?.type}</p>
          </div>
          <div class="card-action">
            <a href="#"
               class="details-btn"
               data-category="${category}"
               data-id="${post.id}">
               Details
            </a>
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
