import { useCart } from '../context/CartContext'

const ProductsCard = ({ product }) => {

    const { addToCart } = useCart();

    return (
        <article className="group flex flex-col rounded-2xl border border-emerald-950/5 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 sm:p-5">
            <div className="mb-5 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-[#f4f6ef] p-5">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
            </div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">{product.category}</p>
            <h2 className="text-lg font-bold text-slate-900">{product.name}</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{product.description}</p>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <p className="text-xl font-extrabold tracking-tight text-emerald-950">${product.price.toFixed(2)}</p>
                <button
                    type="button"
                    onClick={() => { addToCart(product) }}
                    className="rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                Add to cart
                </button>
            </div>
        </article>
    )
}

export default ProductsCard