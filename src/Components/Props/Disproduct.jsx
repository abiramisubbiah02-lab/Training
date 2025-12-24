import React from 'react'
import Productcard from './Productcard';

const Disproduct = () => {
const fashionItems = [
  {
    id: 1,
   
    category: "Footwear",
    price: 2999,
    brand: "Nike",
    image: "https://example.com/images/white-sneakers.jpg"
  },
  {
    id: 2,
    name: "Denim Jacket",
    
    price: 2499,
    brand: "Levi's",
    image: "https://example.com/images/denim-jacket.jpg"
  },
  {
    id: 3,
    
    category: "Accessories",
    price: 4999,
    brand: "Zara",
    image: "https://example.com/images/leather-handbag.jpg"
  },
  {
    id: 4,
    
    category: "Clothing",
    price: 1999,
    brand: "H&M",
    image: "https://example.com/images/floral-dress.jpg"
  }
];


  return (
    <div>
      <Productcard display={fashionItems}/>
    </div>
  )
}

export default Disproduct
