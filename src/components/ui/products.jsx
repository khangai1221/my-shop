import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function Products({ product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <Card className="hover:shadow-lg transition-shadow duration-300 w-[320px] h-[384px] border border-gray-200 rounded-[6px] flex flex-col overflow-hidden cursor-pointer">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-[192px] object-cover rounded-none"
        />
        <CardHeader className="px-6 pt-3 pb-0">
          <CardTitle className="text-base font-semibold line-clamp-2">
            {product.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 pt-1 pb-6">
          <CardDescription className="text-base text-gray-700">
            ${product.price}
          </CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
