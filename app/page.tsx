"use client";
import Link from "next/link";
import { useState } from "react";
type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  stars: number;
  description: string;
};

type CartItem = Product & {
  size: string;
  quantity: number;
};

// ---------- PRODUCTS DATA ----------
// Har product mein: id, name, price, image, stars, description
const newArrivals = [
  {
    id: "1",
    name: "T-SHIRT WITH TAPE DETAILS",
    price: 120,
    image: "img.svg",
    stars: 4.5,
    description: "A stylish and comfortable T-shirt for everyday wear.",
  },
  {
    id: "2",
    name: "SKINNY FIT JEANS",
    price: 240,
    image: "img2.svg",
    stars: 4,
    description: "Modern skinny fit jeans for a stylish look.",
  },
  {
    id: "3",
    name: "CHECKERED SHIRT",
    price: 180,
    image: "img3.svg",
    stars: 4.5,
    description: "A fashionable checkered shirt for everyday wear.",
  },
  {
    id: "4",
    name: "SLEEVE STRIPED T-SHIRT",
    price: 130,
    image: "img4.svg",
    stars: 4.5,
    description: "A comfortable striped T-shirt with a modern design.",
  },
  {
    id: "5",
    name: "VERTICAL STRIPED SHIRT",
    price: 212,
    image: "imgg.svg",
    stars: 5,
    description: "A smart striped shirt for a fashionable outfit.",
  },
  {
    id: "6",
    name: "COURAGE GRAPHIC T-SHIRT",
    price: 145,
    image: "imgg2.svg",
    stars: 3.5,
    description: "A casual graphic T-shirt with a stylish design.",
  },
];

const topSellings = [
  {
    id: "5",
    name: "VERTICAL STRIPED SHIRT",
    price: 212,
    image: "imgg.svg",
    stars: 5,
    description: "A smart striped shirt for a fashionable outfit.",
  },
  {
    id: "6",
    name: "COURAGE GRAPHIC T-SHIRT",
    price: 145,
    image: "imgg2.svg",
    stars: 3.5,
    description: "A casual graphic T-shirt with a stylish design.",
  },
  {
    id: "7",
    name: "LOOSE FIT BERMUDA SHORTS",
    price: 80,
    image: "imgg3.svg",
    stars: 3,
    description: "Relaxed-fit shorts for comfortable everyday wear.",
  },
  {
    id: "8",
    name: "FADED SKINNY JEANS",
    price: 210,
    image: "imgg4.svg",
    stars: 4.5,
    description: "Stylish faded jeans with a slim fit.",
  },
  {
    id: "1",
    name: "T-SHIRT WITH TAPE DETAILS",
    price: 120,
    image: "img.svg",
    stars: 4.5,
    description: "A stylish and comfortable T-shirt for everyday wear.",
  },
  {
    id: "3",
    name: "CHECKERED SHIRT",
    price: 180,
    image: "img3.svg",
    stars: 4.5,
    description: "A fashionable checkered shirt for everyday wear.",
  },
];

const reviews = [
  { name: "Sarah M.", review: "I'm blown away by the quality and style of the clothes I received from Shop.co." },
  { name: "Alex K.", review: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co." },
  { name: "James L.", review: "I'm thrilled to have stumbled upon Shop.co. The selection of clothes is amazing." },
  { name: "Megan R.", review: "Amazing quality and beautiful designs. I love shopping at Shop.co." },
  { name: "Daniel P.", review: "The clothes are comfortable, stylish and affordable." },
  { name: "Olivia S.", review: "Great experience! The delivery was quick and the quality was even better than expected." },
];

export default function Home() {
  // ---------- STATES ----------
  const [moreNew, setMoreNew] = useState(false);
  const [moreTop, setMoreTop] = useState(false);
  const [active, setActive] = useState(0);

  // Product popup ke liye
  const [selected, setSelected] = useState<Product | null>(null);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  // Cart ke liye
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  // ---------- REVIEWS ----------
  const nextReview = () => setActive((p) => (p + 1) % reviews.length);
  const prevReview = () => setActive((p) => (p - 1 + reviews.length) % reviews.length);

  const firstReview = reviews[active];
  const secondReview = reviews[(active + 1) % reviews.length];
  const thirdReview = reviews[(active + 2) % reviews.length];

  // ---------- PRODUCT CLICK ----------
  // Jab product image par click ho
  const openProduct = (product: Product) => {
    setSelected(product);
    setSize("M");
    setQuantity(1);
  };


  // ---------- ADD TO CART ----------
  const addToCart = () => {
    if (!selected) return;
    // cart mein naya item add karo
    setCart([...cart, { ...selected, size, quantity }]);
    setSelected(null);   // popup band karo
    setShowCart(true);   // cart popup kholo
  };

  // ---------- REMOVE FROM CART ----------
  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  // ---------- CART TOTALS ----------
  let cartCount = 0;
  let cartTotal = 0;
  for (let i = 0; i < cart.length; i++) {
    cartCount = cartCount + cart[i].quantity;
    cartTotal = cartTotal + cart[i].price * cart[i].quantity;
  }

  // ---------- PRODUCT CARD (chhota component) ----------
  // Ek product ka card banata hai
  const ProductCard = ({ product }: { product: Product }) => {
    return (
      <div>
        <img
          onClick={() => openProduct(product)}
          className="w-full h-44 sm:h-52 object-cover rounded-2xl cursor-pointer"
          src={product.image}
          alt={product.name}
        />
        <h3 className="font-bold text-sm sm:text-base mt-2">{product.name}</h3>
        <div className="flex w-24 my-1 text-yellow-400">
          {"★".repeat(Math.floor(product.stars))}
          {product.stars % 1 !== 0 && "★"}
          <span className="ml-1 text-xs text-gray-500">{product.stars}/5</span>
        </div>
        <p className="font-bold">${product.price}</p>
      </div>
    );
  };

  return (
    <main className="w-full overflow-x-hidden bg-white">
      {/* ================= HERO SECTION ================= */}
      <div className="w-full bg-[#F2F0F1] px-4 md:px-12 py-8 md:py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h2>
            <p className="mt-4 text-gray-600 text-sm sm:text-base">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of style.
            </p>
            <button className="bg-black text-white rounded-full h-11 px-8 mt-6 text-sm cursor-pointer">
              Shop Now
            </button>

            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <h3 className="font-bold text-2xl sm:text-3xl">200+</h3>
                <p className="text-gray-600 text-xs">International Brands</p>
              </div>
              <div className="border-l border-gray-300 pl-6">
                <h3 className="font-bold text-2xl sm:text-3xl">2,000+</h3>
                <p className="text-gray-600 text-xs">High-Quality Products</p>
              </div>
              <div className="border-l border-gray-300 pl-6">
                <h3 className="font-bold text-2xl sm:text-3xl">30,000+</h3>
                <p className="text-gray-600 text-xs">Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-center">
            <img
              className="w-full max-w-md lg:max-w-lg h-80 sm:h-96 object-cover object-top rounded-2xl"
              src="img.jpg"
              alt="Shop.co fashion"
            />
          </div>
        </div>
      </div>

      {/* ================= LOGOS BAR ================= */}
      <div className="w-full bg-black text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-10">
          <img className="h-6 md:h-7 w-auto" src="logo.svg" alt="" />
          <img className="h-6 md:h-7 w-auto" src="logo2.svg" alt="" />
          <img className="h-6 md:h-7 w-auto" src="logo3.svg" alt="" />
          <img className="h-6 md:h-7 w-auto" src="logo4.svg" alt="" />
          <img className="h-6 md:h-7 w-auto" src="logo5.svg" alt="" />
        </div>
      </div>

      {/* ================= NEW ARRIVALS ================= */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-12 flex flex-col items-center">
        <h3 className="font-extrabold text-2xl sm:text-4xl text-center mb-8">
          NEW ARRIVALS
        </h3>

        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((product, index) => (
            <div
              key={product.id + index}
              className={index >= 2 && !moreNew ? "hidden lg:block" : "block"}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          onClick={() => setMoreNew(!moreNew)}
          className="border border-gray-400 w-full max-w-xs sm:w-36 h-11 rounded-full mt-8 text-gray-700 hover:bg-slate-100 cursor-pointer"
        >
          {moreNew ? "Show Less" : "View All"}
        </button>
      </div>

      <div className="bg-gray-300 h-px w-[90%] max-w-7xl mx-auto"></div>

      {/* ================= TOP SELLINGS ================= */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-12 flex flex-col items-center">
        <h3 className="font-extrabold text-2xl sm:text-4xl text-center mb-8">
          TOP SELLINGS
        </h3>

        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {topSellings.map((product, index) => (
            <div
              key={product.id + index}
              className={index >= 2 && !moreTop ? "hidden lg:block" : "block"}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          onClick={() => setMoreTop(!moreTop)}
          className="border border-gray-400 w-full max-w-xs sm:w-36 h-11 rounded-full mt-8 text-gray-700 hover:bg-slate-100 cursor-pointer"
        >
          {moreTop ? "Show Less" : "View All"}
        </button>
      </div>

      {/* ================= BROWSE BY DRESS STYLE ================= */}
      <div className="px-4 md:px-10">
        <div className="bg-[#F0F0F0] rounded-2xl w-full max-w-6xl mx-auto p-5 md:p-8">
          <h2 className="font-extrabold text-2xl sm:text-3xl text-center mb-8">
            BROWSE BY DRESS STYLE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 h-48 md:h-56 rounded-xl overflow-hidden bg-white">
              <Link href="/Casual" className="block w-full h-full">
                <img src="/casual.svg" alt="Casual" className="w-full h-full object-cover object-top" />
              </Link>
            </div>

            <div className="md:col-span-7 h-48 md:h-56 rounded-xl overflow-hidden bg-white">
              <Link href="/Formal" className="block w-full h-full">
                <img src="/formal.svg" alt="Formal" className="w-full h-full object-cover object-top" />
              </Link>
            </div>

            <div className="md:col-span-7 h-48 md:h-56 rounded-xl overflow-hidden bg-white">
              <Link href="/Party" className="block w-full h-full">
                <img src="/party.svg" alt="Party" className="w-full h-full object-cover object-top" />
              </Link>
            </div>

            <div className="md:col-span-5 h-48 md:h-56 rounded-xl overflow-hidden bg-white">
              <Link href="/Gym" className="block w-full h-full">
                <img src="/gym.svg" alt="Gym" className="w-full h-full object-cover object-top" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= REVIEWS ================= */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 mt-12 mb-12">
        <div className="flex justify-between items-center mb-7">
          <h2 className="font-bold text-2xl md:text-4xl">OUR HAPPY CUSTOMERS</h2>
          <div className="flex gap-4">
            <button onClick={prevReview} className="text-3xl hover:scale-125 transition cursor-pointer">←</button>
            <button onClick={nextReview} className="text-3xl hover:scale-125 transition cursor-pointer">→</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border border-gray-300 rounded-2xl p-5 min-h-52">
            <div className="flex text-yellow-400 text-xl">★★★★★</div>
            <h3 className="flex items-center gap-2 text-lg font-semibold mt-2 mb-2">
              {firstReview.name}
              <img src="check.svg" alt="Verified" className="w-5 h-5" />
            </h3>
            <p className="text-gray-500 text-sm leading-6">"{firstReview.review}"</p>
          </div>

          <div className="hidden md:block border border-gray-300 rounded-2xl p-5 min-h-52">
            <div className="flex text-yellow-400 text-xl">★★★★★</div>
            <h3 className="flex items-center gap-2 text-lg font-semibold mt-2 mb-2">
              {secondReview.name}
              <img src="check.svg" alt="Verified" className="w-5 h-5" />
            </h3>
            <p className="text-gray-500 text-sm leading-6">"{secondReview.review}"</p>
          </div>

          <div className="hidden lg:block border border-gray-300 rounded-2xl p-5 min-h-52">
            <div className="flex text-yellow-400 text-xl">★★★★★</div>
            <h3 className="flex items-center gap-2 text-lg font-semibold mt-2 mb-2">
              {thirdReview.name}
              <img src="check.svg" alt="Verified" className="w-5 h-5" />
            </h3>
            <p className="text-gray-500 text-sm leading-6">"{thirdReview.review}"</p>
          </div>
        </div>
      </div>

      {/* ================= PRODUCT DETAIL POPUP ================= */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button onClick={() => setSelected(null)} className="text-3xl">×</button>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full h-64 sm:h-96 object-contain bg-[#F2F0F1] rounded-2xl"
              />

              <div>
                <h2 className="text-2xl font-extrabold">{selected.name}</h2>
                <div className="flex text-yellow-400 my-2">
                  {"★".repeat(Math.floor(selected.stars))}
                  <span className="ml-2 text-sm text-gray-500">{selected.stars}/5</span>
                </div>
                <p className="text-3xl font-bold">${selected.price}</p>
                <p className="text-gray-600 mt-3">{selected.description}</p>

                <hr className="my-4" />

                <h3 className="font-semibold mb-2">Choose Size</h3>
                <div className="flex gap-2 mb-4">
                  {["S", "M", "L", "XL"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={
                        size === s
                          ? "px-5 py-2 rounded-full bg-black text-white"
                          : "px-5 py-2 rounded-full bg-gray-100"
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="flex gap-3">
                  <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 h-12">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-xl">−</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="text-xl">+</button>
                  </div>

                  <button
                    onClick={addToCart}
                    className="flex-1 bg-black text-white rounded-full h-12"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= CART POPUP ================= */}
      {showCart && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowCart(false)}
        >
          <div
            className="bg-white rounded-3xl p-6 max-w-lg w-full max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-extrabold">YOUR CART ({cartCount})</h2>
              <button onClick={() => setShowCart(false)} className="text-3xl">×</button>
            </div>

            {cart.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item, index) => (
                  <div key={index} className="flex gap-4 border-b pb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-contain bg-[#F2F0F1] rounded-xl"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold">{item.name}</h3>
                      <p className="text-sm text-gray-500">Size: {item.size}</p>
                      <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                      <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-sm text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= FLOATING CART BUTTON ================= */}
      <button
        onClick={() => setShowCart(true)}
        className="fixed bottom-5 right-5 z-40 bg-black text-white rounded-full px-5 h-14 shadow-lg"
      >
        🛒 Cart ({cartCount})
      </button>
    </main>
  );
}