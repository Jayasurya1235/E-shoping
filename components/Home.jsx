import useFetch from "./CustomHook/useFetch";
function Home() {
  const { products } = useFetch("http://localhost:5000/products");
  return (
    <div>
      <h1>HOME</h1>
      <h5>No Products: {products.length}</h5>
    </div>
  );
}
export default Home;
