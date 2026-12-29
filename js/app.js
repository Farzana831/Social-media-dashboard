
import {loadTodos}  from "./todos.js";
import { loadPosts} from "./posts.js"
import {loadUsers} from "./users.js"

async function startApp() {
  await loadUsers();
  await loadPosts();
  await loadTodos();
}
startApp();

