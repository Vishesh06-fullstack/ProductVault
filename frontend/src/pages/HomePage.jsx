import React, { useEffect, useState } from 'react'
import { FaRocket } from "react-icons/fa";
import { Link } from "react-router-dom";
import useProductStore from '../store/product';
import ProductCard from '../components/Productcard';
import CircularProgress from "@mui/material/CircularProgress";



const HomePage = () => {
  const {fetchProducts , products} = useProductStore();

  const [loading , setLoading] = useState(true);


  useEffect(() => {
    fetchProducts();
     setTimeout(() => setLoading(false), 2000);
  }, [fetchProducts]);

  console.log("products", products);

  return (
    <div className='container'>
         {loading ?   <div className='flex justify-center items-center text-red-500'> <CircularProgress /> </div> : null}
      <div className="container-box text-center ">
        <h1  className='md:text-4xl text-3xl text-blue-500 inline-flex items-center font-bold text-center mb-8 mt-8'>
        Current Products <span className='text-blue-500 ml-2'><FaRocket /></span>
      </h1>
     {products.length === 0 && <h2 className='text-gray-400 font-bold  text-3xl'>No Products Found 🥲
        <span className=''><Link to='/create' className='text-blue-500 text-3xl hover:underline'>Create Products</Link></span>
      </h2>}
      </div>

      <div className="grid-container ">
        <div className="grid max-w-6xl mx-auto mb-16 grid-cols-1 p-4  md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-4 mt-4">
          {products.map((product) => (
           <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage
