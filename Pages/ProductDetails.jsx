import { useEffect, useState } from "react";
import { useParams } from "react-router";

function ProductDetails() {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  useEffect(() => {
    fetch(`http://localhost:3000/products/${productId}`)
      .then((res) => res.json())
      .then((product) => setProduct(product));
  }, []);
  return <>{product && <h1>{product.title}</h1>}</>;
}

export default ProductDetails;
