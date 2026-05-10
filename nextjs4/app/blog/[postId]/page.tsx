export default function ({ params }: any) {
  const { postId } = params;
  return (
    <div>
      <h1>Blog Post {postId}</h1>
    </div>
  );
}
