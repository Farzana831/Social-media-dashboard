const API_URL = "https://jsonplaceholder.typicode.com";
export async function getPosts() {
    const response = await fetch(`${API_URL}/posts`); 
    const data = await response.json();

    return data;
}

export async function getUsers() { 
    const response = await fetch(`${API_URL}/users`);
    const data = await response.json(); 
    return data; 
}

export async function getPostDetails(postId) {
    const response = await fetch(`${API_URL}/posts/${postId}`);
    const data = await response.json();
    return data;
}

export async function getPostsComments(postId) {
    const response = await fetch (`${API_URL}/posts/${postId}/comments`);
    const data = await response.json();
    return data; 
}

export async function getTodos() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos"
  );

  if (!response.ok) {
    throw new Error("Failed to load todos");
  }

  return await response.json();
}