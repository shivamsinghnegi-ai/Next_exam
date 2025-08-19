export default async function DeletePost({ params }) {
  const { id } = params;

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: "DELETE",
  });

  const result = await res.text(); // JSONPlaceholder returns empty object

  return (
    <div style={{ padding: "20px" }}>
      <h1>DELETE Request - /api/delete/{id}</h1>
      <pre style={{ background: "#f4f4f4", padding: "10px", borderRadius: "8px" }}>
        {result || "{}"}
      </pre>
    </div>
  );
}
