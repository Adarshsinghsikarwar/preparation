export default function ({ params }: any) {
  const { product } = params;
  return (
    <div>
      <h1>Product {JSON.stringify(product)}</h1>
    </div>
  );
}