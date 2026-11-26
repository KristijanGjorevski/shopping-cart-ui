import { useCart } from '../context/CartContext'

const UserCart = () => {
    const { cart } = useCart()

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cart.map((item) => (
                <article key={item.id} className="flex flex-col rounded-2xl border border-emerald-950/5 bg-white p-5 shadow-sm">
                    <img src={item.image} alt={item.name} className="mb-4 h-40 rounded-xl bg-[#f4f6ef] object-contain p-4" />
                    <h2 className="text-lg font-bold text-slate-900">{item.name}</h2>
                    <p className="mb-2 mt-2 text-sm text-slate-500">{item.description}</p>
                    <p className="mt-auto pt-3 font-bold text-emerald-950">
                        ${item.price.toFixed(2)} <span className="font-medium text-slate-500">· Qty {item.qty}</span>
                    </p>
                </article>
            ))}
        </div>

    )
}

export default UserCart