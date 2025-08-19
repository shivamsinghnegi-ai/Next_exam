export default async function UpdatePost({ params }) {
  const { id } = params;

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id,
      title: "Updated Title",
      body: "This post has been updated using PUT request.",
      userId: 1,
    }),
  });

  const updatedPost = await res.json();

  return (
    <div style={{ padding: "20px" }}>
      <h1>PUT Request - /api/update/{id}</h1>
      <pre style={{ background: "#f4f4f4", padding: "10px", borderRadius: "8px" }}>
        {JSON.stringify(updatedPost, null, 2)}
      </pre>
    </div>
  );
}
