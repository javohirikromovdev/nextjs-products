import Link from "next/link";

type Product = {
  id: string | number;
  title: string;
};

async function getProducts(
  search: string,
  minPrice: string,
  maxPrice: string
): Promise<Product[]> {
  const params = new URLSearchParams();
  if (search) params.append("search", search);
  if (minPrice) params.append("minPrice", minPrice);
  if (maxPrice) params.append("maxPrice", maxPrice);

  const res = await fetch(
    `http://localhost:3000/api/products?${params.toString()}`,
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Mahsulotlarni olishda xato");
  return res.json();
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}) {
  const { search = "", minPrice = "", maxPrice = "" } = await searchParams;

  const products = await getProducts(search, minPrice, maxPrice);

  return (
    <div>
      <form>
        <input
          type="text"
          name="search"
          placeholder="Search"
          defaultValue={search}
        />
        <input
          type="number"
          name="minPrice"
          placeholder="Min price"
          defaultValue={minPrice}
        />
        <input
          type="number"
          name="maxPrice"
          placeholder="Max price"
          defaultValue={maxPrice}
        />
        <button type="submit">Filter</button>
      </form>

      {products.map((product) => (
        <div key={product.id}>
          <Link href={`/products/${product.id}`}>{product.title}</Link>
        </div>
      ))}
    </div>
  );
}