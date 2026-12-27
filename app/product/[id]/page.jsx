
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const products = [
  {
    id: "1",
    name: "T-SHIRT WITH TAPE DETAILS",
    price: 120,
    image: "/img.svg",
    category: "New Arrivals",
    description: "A stylish and comfortable T-shirt for everyday wear.",
  },
  {
    id: "2",
    name: "SKINNY FIT JEANS",
    price: 240,
    image: "/img2.svg",
    category: "New Arrivals",
    description: "Modern skinny fit jeans for a stylish look.",
  },
  {
    id: "3",
    name: "CHECKERED SHIRT",
    price: 180,
    image: "/img3.svg",
    category: "New Arrivals",
    description: "A fashionable checkered shirt for everyday wear.",
  },
  {
    id: "4",
    name: "SLEEVE STRIPED T-SHIRT",
    price: 130,
    image: "/img4.svg",
    category: "New Arrivals",
    description: "A comfortable striped T-shirt with a modern design.",
  },
  {
    id: "5",
    name: "VERTICAL STRIPED SHIRT",
    price: 212,
    image: "/imgg.svg",
    category: "Top Sellings",
    description: "A smart striped shirt for a fashionable outfit.",
  },
  {
    id: "6",
    name: "COURAGE GRAPHIC T-SHIRT",
    price: 145,
    image: "/imgg2.svg",
    category: "Top Sellings",
    description: "A casual graphic T-shirt with a stylish design.",
  },
  {
    id: "7",
    name: "LOOSE FIT BERMUDA SHORTS",
    price: 80,
    image: "/imgg3.svg",
    category: "Top Sellings",
    description: "Relaxed-fit shorts for comfortable everyday wear.",
  },
  {
    id: "8",
    name: "FADED SKINNY JEANS",
    price: 210,
    image: "/imgg4.svg",
    category: "Top Sellings",
    description: "Stylish faded jeans with a slim fit.",
  },
  {
    id: "8",
    name: "FADED SKINNY JEANS",
    price: 210,
    image: "/imgg4.svg",
    category: "Top Sellings",
    description: "Stylish faded jeans with a slim fit.",
  },
];

function ProductLoading() {
  return (
    <main className="min-h-screen bg-white px-5 py-8 md:px-12">
      <p className="animate-pulse text-gray-500">
        Loading product...
      </p>
    </main>
  );
}

async function ProductContent({ params }) {
  const { id } = await params;

  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white px-5 py-8 md:px-12">
      <Link
        href="/"
        className="mb-8 inline-block text-gray-600 hover:text-black"
      >
        ← Back to Home
      </Link>

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div className="rounded-3xl bg-[#F2F0F1] p-5">
          <img
            src={product.image}
            alt={product.name}
            className="h-96 w-full rounded-2xl object-contain md:h-125"
          />
        </div>

        <div className="flex flex-col items-start gap-5">
          <p className="text-gray-500">{product.category}</p>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            {product.name}
          </h1>

          <p className="text-3xl font-bold">
            ${product.price}
          </p>

          <p className="leading-7 text-gray-600">
            {product.description}
          </p>

          <div>
            <h2 className="mb-3 font-semibold">Choose Size</h2>

            <div className="flex gap-3">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  className="rounded-full border px-5 py-2 hover:bg-black hover:text-white"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button className="w-full rounded-full bg-black py-4 text-white hover:bg-gray-800">
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

export default function ProductDetail({ params }) {
  return (
    <Suspense fallback={<ProductLoading />}>
      <ProductContent params={params} />
    </Suspense>
  );
}
