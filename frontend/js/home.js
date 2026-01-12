fetch("http://localhost:5000/api/blogs")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((b) => {
      document.getElementById("feed").innerHTML += `
      <div class="blog" onclick="openBlog('${b._id}')">
        <h2>${b.title}</h2>
        <p>${b.story.substring(0, 100)}...</p>
      </div>
    `;
    });
  });

function openBlog(id) {
  window.location = "blog.html?id=" + id;
}
