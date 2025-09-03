import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

export default async function ProductPage({ params }) {
  const { id } = params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();

  const relatedRes = await fetch(`https://dummyjson.com/products?limit=4`);
  const relatedData = await relatedRes.json();
  const relatedProducts = relatedData.products;

  if (!product) {
    return <p className="text-center mt-10">Product not found</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Header />

      <div className="max-w-5xl mx-auto mt-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="max-w-5xl mx-auto mt-8 flex flex-col md:flex-row gap-8 bg-white rounded-xl shadow p-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full md:w-1/2 h-auto object-cover rounded-lg shadow-md"
        />
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
          <p className="text-2xl font-semibold text-green-600">
            ${product.price}
          </p>
          <p className="text-sm text-gray-500">Category: {product.category}</p>

          <div className="mt-6 space-y-3">
            <div>
              <h3 className="font-semibold text-sm flex items-center gap-1">
                🚚 Free shipping
              </h3>
              <p className="text-gray-600 text-sm">
                Free standard shipping on orders over $50
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-sm flex items-center gap-1">
                🔄 30-Day returns
              </h3>
              <p className="text-gray-600 text-sm">
                Shop with confidence with our 30-day return policy
              </p>
              <Button variant="secondary">Buy</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((p) => (
            <Link key={p.id} href={`/product/${p.id}`}>
              <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-lg transition cursor-pointer">
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="w-full h-40 object-cover rounded-md"
                />
                <h3 className="mt-3 font-semibold text-gray-800 text-center">
                  {p.title}
                </h3>
                <p className="text-green-600 font-bold">${p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
