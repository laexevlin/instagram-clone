const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "images/avatar-vangogh.jpg",
    post: "images/post-vangogh.jpg",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "images/avatar-courbet.jpg",
    post: "images/post-courbet.jpg",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "images/avatar-ducreux.jpg",
    post: "images/post-ducreux.jpg",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

const contentContainer = document.getElementById("content");

renderPosts();

function renderPosts() {
  contentContainer.innerHTML = "";
  for (const post of posts) {
    contentContainer.innerHTML += `<section>
            <div class="author">
              <img
                src="${post.avatar}"
                alt="The avatar of ${post.name}"
                class="avatar__author"
              />
              <div class="author__info">
                <p class="author__name">${post.name}</p>
                <p>${post.location}</p>
              </div>
            </div>

            <img
              src="${post.post}"
              alt="The photo of ${post.name}"
              class="post__img"
            />
            <div class="button__panel">
              <img src="images/icon-heart.png" alt="The heart icon" class="like__btn" />
              <img src="images/icon-comment.png" alt="The comment icon" />
              <img src="images/icon-dm.png" alt="The direct message icon" />
            </div>
            <p class="likes__number">${post.likes} likes</p>
            <p class="post__text">
              <span class="username">${post.username}</span> ${post.comment}
            </p>
          </section>
          <div class="post__spacing"></div>`;
  }
}

contentContainer.addEventListener("dblclick", function (e) {
  if (e.target.classList.contains("post__img")) {
    const index = Array.from(
      contentContainer.querySelectorAll(".post__img"),
    ).indexOf(e.target);

    posts[index].likes++;
    renderPosts();
  }
});

contentContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("like__btn")) {
    const index = Array.from(
      contentContainer.querySelectorAll(".like__btn"),
    ).indexOf(e.target);

    posts[index].likes++;
    renderPosts();
  }
});
