import { FaBabyCarriage } from "react-icons/fa";
import ProductList from './components/ProductList';
import Header from "./components/Header";

const App = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-[#eef7ef] via-[#fffdf8] to-[#edf6f3] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <section className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 px-6 py-10 text-white shadow-xl shadow-emerald-950/10 sm:px-10 sm:py-14">
            <div className="max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
                <FaBabyCarriage aria-hidden="true" />
                Thoughtful finds, everyday
              </span>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Good things for your everyday.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-emerald-100/85 sm:text-lg">
                Discover useful tech and little upgrades, picked to make life feel a bit easier.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium text-emerald-50">
              <span className="rounded-full bg-white/10 px-4 py-2">Curated essentials</span>
              <span className="rounded-full bg-white/10 px-4 py-2">Easy, thoughtful shopping</span>
            </div>
          </section>

          <section aria-labelledby="catalog-heading">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">The collection</p>
                <h2 id="catalog-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Browse all products
                </h2>
              </div>
              <p className="text-sm text-slate-500">A few favorites to get you started</p>
            </div>
            <ProductList />
          </section>
        </div>
      </main>
    </>
  )
}

export default App