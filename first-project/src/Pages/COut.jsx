import React from "react";
import { useNavigate } from "react-router-dom";
const data = [
  {
    id: 1,
    image:
      "https://discoverpilgrim.com/cdn/shop/files/1_1_8e7af809-864c-4790-95e1-217a723a242c.jpg?v=1749549112&width=500",
    title: "15% Vitamin C Face Serum For Advanced Brightness (20 ml)",
    description:
      "Boosts Brightness • Reduces Hyperpigmentation • Protects From...",
    rating: 4.0,
    reviews: 7,
    price: "₹545.00",
    btn: "ADD TO CART",
  },
  {
    id: 2,
    image:
      "https://cdn.shopify.com/s/files/1/0620/1629/1045/files/AdvancedHairGrowthSerum_100ml_1080x1080_White-background-with-ingredients-_-Stamp_e89fadaa-53fa-4d5d-b9be-a8233b1afbb3.jpg?v=1720187700&width=400",
    title: "3% Redensyl + 4% Anagain Hair Growth Serum",
    description:
      "New Hair Growth in 28 Days • Stops Hair Loss & Hair Thinning • Non-...",
    rating: 4.6,
    reviews: 7,
    price: "₹525.00",
    btn: "ADD TO CART",
  },
  {
    id: 3,
    image:
      "https://cdn.shopify.com/s/files/1/0620/1629/1045/products/1_a73e57fa-e268-4b92-8d92-6fd6c6ddba0b.jpg?v=1645600860",
    title: "Niacinamide 10% + Zinc 1% Serum",
    description: "Controls Sebum • Reduces Acne Marks • Evens Skin Tone",
    rating: 4.3,
    reviews: 22,
    price: "₹499.00",
    btn: "ADD TO CART",
  },
  {
    id: 4,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/face-wash.jpg?v=1649740213",
    title: "Volcanic Lava Face Wash With Yugdugu & White Lotus",
    description: "Removes Impurities • Controls Oil • Refreshing Cleanse",
    rating: 4.1,
    reviews: 14,
    price: "₹275.00",
    btn: "ADD TO CART",
  },
  {
    id: 5,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/body-mist.jpg?v=1638700114",
    title: "Sulfate-Free Body Mist With French Red Vine",
    description: "Long Lasting Fragrance • Refreshing & Gentle • Non-Sticky",
    rating: 4.7,
    reviews: 10,
    price: "₹350.00",
    btn: "ADD TO CART",
  },
  {
    id: 6,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/shampoo.jpg?v=1638797114",
    title: "Argan Oil Shampoo For Hair Repair & Nourishment",
    description: "Repairs Damage • Adds Shine • Sulfate-Free Formula",
    rating: 4.5,
    reviews: 19,
    price: "₹399.00",
    btn: "ADD TO CART",
  },
  {
    id: 7,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/hair-mask.jpg?v=1639740113",
    title: "Keratin Hair Mask With Camellia",
    description: "Deep Conditioning • Reduces Frizz • Smooth Finish",
    rating: 4.4,
    reviews: 13,
    price: "₹475.00",
    btn: "ADD TO CART",
  },
  {
    id: 8,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/sunscreen.jpg?v=1632740112",
    title: "SPF 50 PA+++ Matte Sunscreen With Chamomile",
    description: "UVA/UVB Protection • Matte Finish • Lightweight Formula",
    rating: 4.2,
    reviews: 25,
    price: "₹599.00",
    btn: "ADD TO CART",
  },
  {
    id: 9,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/lip-balm.jpg?v=1631742111",
    title: "Shea Butter Lip Balm With SPF",
    description: "Moisturizes Lips • Heals Cracks • Sun Protection",
    rating: 4.6,
    reviews: 18,
    price: "₹199.00",
    btn: "ADD TO CART",
  },
  {
    id: 10,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/night-cream.jpg?v=1631711111",
    title: "Retinol Night Cream For Fine Lines",
    description: "Reduces Wrinkles • Firms Skin • Overnight Hydration",
    rating: 4.3,
    reviews: 16,
    price: "₹645.00",
    btn: "ADD TO CART",
  },
  {
    id: 11,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/scalp-scrub.jpg?v=1632787412",
    title: "Tea Tree Scalp Scrub For Dandruff & Itch Relief",
    description: "Soothes Scalp • Reduces Dandruff • Refreshes Roots",
    rating: 4.5,
    reviews: 11,
    price: "₹325.00",
    btn: "ADD TO CART",
  },
  {
    id: 12,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/face-mask.jpg?v=1622787412",
    title: "Detox Green Tea Clay Face Mask",
    description: "Detoxifies Pores • Controls Oil • Tightens Skin",
    rating: 4.1,
    reviews: 20,
    price: "₹475.00",
    btn: "ADD TO CART",
  },
  {
    id: 13,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/body-yogurt.jpg?v=1619787412",
    title: "Body Yogurt With Hyaluronic Acid",
    description: "Quick Absorbing • Long-lasting Moisture • Lightweight",
    rating: 4.4,
    reviews: 15,
    price: "₹385.00",
    btn: "ADD TO CART",
  },
  {
    id: 14,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/face-toner.jpg?v=1618787412",
    title: "Alcohol-Free Face Toner With Witch Hazel",
    description: "Minimizes Pores • Refreshes Skin • Balances pH",
    rating: 4.0,
    reviews: 9,
    price: "₹275.00",
    btn: "ADD TO CART",
  },
  {
    id: 15,
    image:
      "https://discoverpilgrim.com/cdn/shop/products/hair-serum.jpg?v=1617787412",
    title: "Biotin Hair Serum With Bhringraj",
    description: "Strengthens Hair • Adds Shine • Non-Sticky Texture",
    rating: 4.7,
    reviews: 23,
    price: "₹449.00",
    btn: "ADD TO CART",
  },
];

const COut = () => {
  const navigate = useNavigate();
  
  const handelNavigate = (item) => {
    navigate('/CIn',{state:item})
  };

  return (
    <div>
      {data.map(item => (
        <>
          <div
            style={{ width: 200, marginTop: 20 ,cursor:'pointer'}}
            onClick={()=>handelNavigate(item)}

          >
            <h2>{item.title}</h2>
            <h4>{item.description}</h4>
            <h2>{item.price}</h2>
          </div>
        </>
      ))}
    </div>
  );
};

export default COut;
