import {getPosts, getPostDetails, getPostsComments } from "./api.js"

const postsContainer = document.querySelector("#posts-container");
const postsLoader = document.querySelector("#posts-loader");
const postDetailsContainer = document.querySelector("#post-details-container");
const searchPostsInput = document.querySelector("#search-posts");



export let allPosts = [];
export let favoritePosts = JSON.parse(localStorage.getItem("favoritePosts")) || [];

let allUsers = [];

export function setPostUsers(users) {
  allUsers = users;
}

function displayPosts(posts) {
  postsContainer.innerHTML = "";
  if (posts.length === 0) {
    postsContainer.textContent = "No posts found.";
    return;
  }
  posts.forEach(post => {
    const postCard = document.createElement("div");
    postCard.classList.add("post-card");

    const title = document.createElement("h3");
    title.textContent = post.title;
    const user = allUsers.find(user => user.id === post.userId);
    const author = document.createElement("p");
    author.textContent = user ? `Author : ${user.name}` : "Author :Unknown";

    const body = document.createElement("p");
    body.textContent = post.body;

    const detailsButton = document.createElement("button");
    detailsButton.textContent = "View Details";
    detailsButton.addEventListener("click", () => {
      showPostDetails(post.id);
    });
    const favoriteButton = document.createElement("button");

    favoriteButton.textContent = favoritePosts.includes(post.id)
      ? "Remove Favorite"
      : "Add to Favorites";

    favoriteButton.addEventListener("click", () => {
      toggleFavorite(post.id);

      favoriteButton.textContent = favoritePosts.includes(post.id)
        ? "Remove Favorite"
        : "Add to Favorites";
    });
    postCard.append(title, author, body, detailsButton, favoriteButton);
    postsContainer.append(postCard);
  });
}

async function loadPosts() {
  const posts = await getPosts();
  allPosts = posts;
  console.log(posts);
  displayPosts(posts);
  postsLoader.hidden = true;
}

export {displayPosts, loadPosts};


function toggleFavorite(postId) {
  if (favoritePosts.includes(postId)) {
    favoritePosts = favoritePosts.filter(id => id !== postId);
  } else {
    favoritePosts.push(postId);
  }

  localStorage.setItem("favoritePosts", JSON.stringify(favoritePosts));
}

document.querySelector("#favorite-only").addEventListener("click", () => {
  const favoritePostsList = allPosts.filter(post =>
    favoritePosts.includes(post.id)
  );

  displayPosts(favoritePostsList);
});


async function showPostDetails
(postId) {
  const post = await getPostDetails(postId);
  postDetailsContainer.innerHTML = "";
  const postTitle = document.createElement("h2");
  postTitle.textContent = post.title;
  const postBody = document.createElement("p");
  postBody.textContent = post.body;
  postDetailsContainer.append(postTitle, postBody);
  await showPostComments(postId);
}

async function showPostComments(postId) {
  const comments = await getPostsComments(postId);
  const commentsTitle = document.createElement("h3");
  commentsTitle.textContent = "comments";
  postDetailsContainer.append(commentsTitle);
  comments.forEach(comment => {
    const commentCard = document.createElement("div");
    commentCard.classList.add("comment-card");
    const name = document.createElement("h4");
    name.textContent = comment.name;
    const email = document.createElement("p");
    email.textContent = comment.email;
    const body = document.createElement("p");
    body.textContent = comment.body;
    commentCard.append(name, email, body);
    postDetailsContainer.append(commentCard);

  });
}

function filterPosts() {
  const searchText = searchPostsInput.value.toLowerCase().trim();
  const authorFilter = document.querySelector("#filter-user");
  const selectedAuthor = authorFilter.value;
  const filteredPosts = allPosts.filter(post => {
    const matchesTitle = post.title.toLowerCase().includes(searchText);
    const matchesAuthor = selectedAuthor === "all" || post.userId === Number(selectedAuthor);
    return matchesTitle && matchesAuthor;
  });
  displayPosts(filteredPosts);
}
searchPostsInput.addEventListener("input", filterPosts);
const authorFilter = document.querySelector("#filter-user");
authorFilter.addEventListener("change", filterPosts);
const resetFiltersButton = document.querySelector("#reset-filters");
resetFiltersButton.addEventListener("click", () => {
  searchPostsInput.value = "";
  authorFilter.value = "all";
  filterPosts(); 
  
});