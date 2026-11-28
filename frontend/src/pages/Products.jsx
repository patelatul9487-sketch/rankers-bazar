import { lazy, Suspense } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import LoadingProduct from "../components/LoadingProducts";
import useInfinite from "../utils/userInfinite";
const ProductTemplate = lazy(() => import("../components/ProductTemplete"));

const Products = () => {
    const { products, hasMore, isLoading, error, fetchlazyProducts } =
        useInfinite();

    return (
        <>
            <InfiniteScroll
                dataLength={products.length}
                next={fetchlazyProducts}
                hasMore={hasMore}
                loader={
                    isLoading ? (
                        <p className="py-4 text-center" role="status">
                            Loading products...
                        </p>
                    ) : null
                }
                endMessage={
                    <p className="py-4 text-center">
                        <b>
                            {products.length > 0
                                ? "All products are loaded."
                                : "No products found."}
                        </b>
                    </p>
                }
            >
                <div className="product-grid w-full flex flex-wrap">
                    {products.map((product) => (
                        <Suspense
                            key={product.id}
                            fallback={<LoadingProduct />}
                        >
                            <ProductTemplate p={product} />
                        </Suspense>
                    ))}
                </div>
            </InfiniteScroll>
            {error && (
                <div className="py-4 text-center" role="alert">
                    <p>{error}</p>
                    <button
                        className="mt-2 rounded bg-emerald-700 px-4 py-2 text-white hover:bg-emerald-800 disabled:opacity-60"
                        disabled={isLoading}
                        onClick={fetchlazyProducts}
                        type="button"
                    >
                        Retry
                    </button>
                </div>
            )}
        </>
    );
};

export default Products;