import { useState } from "react";
import myData from '../../data/products.json'
import ProductCard from "./ProductCard";
import '../styles/productGrid.css'

const ProductGrid = () =>{


    return(
        <div className="productGrid">
            <ProductCard />
            <ProductCard />
            <ProductCard />
        </div>
    )
}
export default ProductGrid