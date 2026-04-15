export async function fetchPosts() {
  try {
    const response = await fetch("./src/data/posts.json");

    if (!response.ok) {
      return [];
    }

    return await response.json();
  } catch {
    return [];
  }
}
