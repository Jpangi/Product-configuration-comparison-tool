import { useState } from "react";

export const ProductFilter = ({ product, onProductChange}) => {

  const handleProductChange = (e) => {
    const chosenName = e.target.value;
    const match = product.find((p) => p.name === chosenName);
    onProductChange(match);
  };
  return (
    <div>
      <select onChange={handleProductChange}>
        {product.map((p) => (
          <option key={p.id} value={p.name}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  );
};



// need an onSubmit i think to change default image to color image

export const ChangeColor = ({ selectedProduct, onColorChange }) => {
  return (
    <div className="color-picker">
      {selectedProduct.availableColors.map((c) => (
        <div
          key={c.id}
          onClick={() => onColorChange(c)}
          title={c.name}
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            backgroundColor: c.hex,
            border: "2px solid #ccc",
            margin: "0 6px",
            display: "inline-block",
            cursor: "pointer",
          }}
        />
      ))}
    </div>
  );
};


