export default async function CreatePostPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Hello",
      body: "Next.js API test",
      userId: 1,
    }),
  });

  const data = await res.json();

  return (
    <div style={{ padding: "20px" }}>
      <h1>POST Request - /api/create</h1>
      <pre style={{ background: "#f4f4f4", padding: "10px", borderRadius: "8px" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
