export default async function PostsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();
  const firstFive = posts.slice(0, 5);

  return (
    <div style={{ padding: "20px" }}>
      <h1>GET Request - /api/posts</h1>
      <h2>First 5 Posts</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {firstFive.map((post) => (
          <li key={post.id} style={{ marginBottom: "15px", border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
