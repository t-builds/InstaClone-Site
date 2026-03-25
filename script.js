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

const feed = document.getElementById("feed");

posts.forEach((post) => {
  feed.innerHTML += `
    <div class="post">
      <div class="post-header">
        <img src="${post.avatar}" class="avatar" />
        <div>
          <p class="name">${post.name}</p>
          <p class="location">${post.location}</p>
        </div>
      </div>

      <img src="${post.post}" class="post-img" />

      <div class="post-actions">
        <img class="like" src="images/icon-heart.png" />
        <img class="comment" src="images/icon-comment.png" />
        <img class="dm" src="images/icon-dm.png" />
      </div>

      <div class="post-footer">
      <p class="likes">${post.likes} likes</p>
      <p class="cmnt"><b>${post.username}</b> ${post.comment}</p>
      </div>
    </div>
  `;
});
