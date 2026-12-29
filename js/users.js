import { getUsers } from "./api.js";
const usersContainer = document.querySelector("#users-container");
import { setPostUsers } from "./posts.js";

export function displayUsers(users) {
  usersContainer.innerHTML = "";
  users.forEach(user => {
    const card = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = user.name;
    card.addEventListener("click", () => {
      showUserProfile(user);
    });
    card.append(name);
    usersContainer.append(card);
  });
}

export async function loadUsers() {
  const users = await getUsers();

  setPostUsers(users);
  const authorFilter = document.querySelector("#filter-user");
  users.forEach(user => {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    authorFilter.append(option);
  });
  console.log(users);
  displayUsers(users);
}



export async function showUserProfile(user) {
  const profileContainer = document.querySelector("#user-profile-container");
  profileContainer.hidden = false;
  usersContainer.computedStyleMap.display = "none";
  profileContainer.innerHTML = "Loading profile...";

  try {
    const userResponse = await fetch(
      `https://jsonplaceholder.typicode.com/users/${user.id}`
    );

    const postsResponse = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
    );

    if (!userResponse.ok || !postsResponse.ok) {
      throw new Error("Failed to load profile");
    }

    const userDetails = await userResponse.json();
    const userPosts = await postsResponse.json();

    profileContainer.innerHTML = "";

    const backButton = document.createElement("button");
    backButton.textContent = "Back to Users";

    backButton.addEventListener("click", () => {
      profileContainer.hidden = true;
      usersContainer.style.display = "";
      profileContainer.innerHTML = "";
    });

    profileContainer.append(backButton);

    const profileName = document.createElement("h2");
    profileName.textContent = userDetails.name;

    const username = document.createElement("p");
    username.textContent = userDetails.username;

    const email = document.createElement("p");
    email.textContent = userDetails.email;

    const city = document.createElement("p");
    city.textContent = userDetails.address.city;

    const company = document.createElement("p");
    company.textContent = userDetails.company.name;

    const website = document.createElement("p");
    website.textContent = userDetails.website;

    profileContainer.append(
      profileName, username, email, city, company, website
    );

    const postsTitle = document.createElement("h3");
    postsTitle.textContent = "User Posts";
    profileContainer.append(postsTitle);

    userPosts.forEach(post => {
      const title = document.createElement("p");
      title.textContent = post.title;
      const body = document.createElement("p");
      body.textContent = post.body;

      profileContainer.append(title, body);
    });

  } catch (error) {
    profileContainer.textContent = "Unable to load profile.";
    const backButton = document.createElement("button");
    backButton.textContent = "Back to Users";

    backButton.addEventListener("click", () => {
      profileContainer.hidden = true;
      document.querySelector("#users-container").hidden = false;
      profileContainer.innerHTML = "";
    });

    profileContainer.append(backButton);
  }
}




