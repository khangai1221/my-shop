import Header from "../components/ui/header";
import Products from "../components/ui/products";
import Footer from "../components/ui/footer";
import { SkeletonCard } from "../components/ui/SkeletonCard";
import Pagination from "../components/ui/pagination";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center bg-gray-50 mb-16 px-28 py-12 w-full h-[917px]">
      <div className="md:w-1/2 flex flex-col justify-center">
        <h1 className="text-5xl font-extrabold text-black mb-6 leading-tight">
          Discover Amazing Products
        </h1>
        <p className="text-gray-600 text-xl">
          Explore our wide range of products carefully curated just for you.
        </p>
      </div>
      <div className="md:w-1/2 flex justify-end">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <img
              src="/img/camera-stand.png"
              alt="Product 1"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/plant.png"
              alt="Product 2"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/black.png"
              alt="Product 3"
              className="w-52 h-52 object-cover rounded-lg"
            />
          </div>
          <div className="flex gap-4 -ml-10">
            <img
              src="/img/perfum.png"
              alt="Product 4"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/1.png"
              alt="Product 5"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/speaker.png"
              alt="Product 6"
              className="w-52 h-52 object-cover rounded-lg"
            />
          </div>
          <div className="flex gap-4">
            <img
              src="/img/mac.png"
              alt="Product 7"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/dress.png"
              alt="Product 8"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/bat.png"
              alt="Product 9"
              className="w-52 h-52 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function Home({ searchParams }) {
  const page = parseInt(searchParams?.page) || 1;
  const limit = page === 1 ? 4 : 15;
  const skip = page === 1 ? 0 : (page - 2) * limit;
  const res = await fetch(
    `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
    { cache: "no-store" }
  );
  const data = await res.json();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {page === 1 && <Header />}

      {page === 1 && <HeroSection />}

      {page === 1 && (
        <div className="mb-8 text-left">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <p className="text-gray-500 text-lg mt-2">
            Check out our most popular items that customers love
          </p>
        </div>
      )}

      <div
        className={`grid gap-8 ${
          page === 1
            ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        }`}
      >
        {data.products.map((product) => (
          <Products key={product.id} product={product} />
        ))}
      </div>

      {page === 1 && (
        <div className="flex justify-end mt-10">
          <Link href="/?page=2">
            <Button
              variant="outline"
              size="lg"
              className="px-6 py-3 text-lg text-white bg-black"
            >
              View All Products
            </Button>
          </Link>
        </div>
      )}

      {page !== 1 && (
        <Pagination
          currentPage={page}
          totalPages={Math.ceil(100 / limit)}
          basePath="/?page="
        />
      )}

      <Footer />
    </div>
  );
}
