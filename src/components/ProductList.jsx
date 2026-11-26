import ProductsCard from "./ProductsCard";
import { useProduct } from "../context/ProductContext";

const ProductList = () => {

    const { products, loading, error } = useProduct();


    if (loading) {
        return <p className="rounded-2xl border border-emerald-950/5 bg-white p-6 text-slate-600">Loading products...</p>
    }

    if (error) {
        return (
            <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
                Could not load products: {error}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {products.map((product) => (
                <ProductsCard key={product.id} product={product} />
            ))}
        </div>
    )
}

export default ProductList;