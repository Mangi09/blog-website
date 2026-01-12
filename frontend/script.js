const API = "http://localhost:5000/posts";

async function loadPosts() {
  const res = await fetch(API);
  const posts = await res.json();

  let html = "";
  posts.forEach((p) => {
    html += `
      <div class="post">
        <h3>${p.title}</h3>
        <p>${p.content.substring(0, 120)}...</p>
      </div>
    `;
  });

  document.getElementById("posts").innerHTML = html;
}

loadPosts();
