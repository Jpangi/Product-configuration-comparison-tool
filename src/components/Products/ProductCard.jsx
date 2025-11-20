//Homepage -> product Card
import { useState } from "react";
import myData from "../../data/products.json";
import { ChangeColor } from "../Configurations/OptionSelector";
import { ProductFilter } from "../Configurations/OptionSelector";
// display individual macbooks with image name and price
const ProductCard = () => {
  const product = myData.products;
  const [selectedProduct, setSelectedProduct] = useState(product[0]);
  const [color, setSelectedColor] = useState(selectedProduct.availableColors[0])

  return (
    <div className="productCard">
      <ProductFilter
        product={product}
        onProductChange={(product) => {
          setSelectedProduct(product);
        }}
      />
      {/* replace with product image component */}
      <img src={selectedProduct.defaultImage} />
      <h1>{selectedProduct.name}</h1>
      {/* replace with Price Display component */}
      <p>Price: ${selectedProduct.basePrice}</p>
        <ChangeColor 
        color={color}
        selectedProduct={selectedProduct}
        onColorChange={setSelectedColor}
        
        />
    </div>
  );
};
export default ProductCard;
