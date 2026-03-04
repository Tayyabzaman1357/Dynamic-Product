import React, { useEffect, useState } from "react";
import { Link } from "react-router";


interface MyType {
  id: number;
  images: string[];
  title: string;
  description: string;
  price: number;
}

const Product = () => {
  const [products, setProducts] = useState<MyType[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="container">
      {products.map((ele) => {
        return (
          <div className="card" key={ele.id}>
            <img src={ele.images[0]} alt={ele.title} />
            <h2>{ele.title}</h2>
            <p>{ele.description.slice(0, 80)}...</p>
            <strong>${ele.price}</strong>

            <Link to={`/product/${ele.id}`}>
              <button>View Detail</button>
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default Product;