import React, { useEffect, useState } from "react";
import { useParams } from "react-router";


interface MyType {
  id: number;
  images: string[];
  title: string;
  description: string;
  price: number;
}

const ProductDeatail = () => {
  const [product, setProduct] = useState<MyType | null>(null);
  const { id } = useParams();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <img src={product.images[0]} alt={product.title} />

        <div className="info">
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <h2>${product.price}</h2>
        </div>
      </div>
    </div>
  );
};

export default ProductDeatail;