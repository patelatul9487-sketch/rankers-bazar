import { useDispatch, useSelector } from "react-redux";
import { lazyloadproduct } from "../store/reducers/productSlice";
import axios from "../api/config";
import { useCallback, useEffect, useRef, useState } from "react";

const PAGE_SIZE = 6;

const useInfinite = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.productReducer);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const page = useRef(1);
    const hasMoreRef = useRef(true);
    const isFetching = useRef(false);

    const fetchlazyProducts = useCallback(async () => {
        if (isFetching.current || !hasMoreRef.current) return;

        isFetching.current = true;
        setIsLoading(true);
        setError("");

        try {
            const { data } = await axios.get(
                `/products?_page=${page.current}&_per_page=${PAGE_SIZE}`
            );

            if (!Array.isArray(data.data)) {
                throw new Error("The products response has an invalid format.");
            }

            const newProducts = data.data;
            if (newProducts.length > 0) {
                dispatch(lazyloadproduct(newProducts));
                page.current += 1;
            }

            const nextPageExists =
                newProducts.length > 0 &&
                (Object.prototype.hasOwnProperty.call(data, "next")
                    ? data.next !== null && data.next !== undefined
                    : newProducts.length === PAGE_SIZE);
            hasMoreRef.current = nextPageExists;
            setHasMore(nextPageExists);
        } catch (loadError) {
            console.error("Failed to load products:", loadError);
            setError("Products could not be loaded. Please try again.");
        } finally {
            isFetching.current = false;
            setIsLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        fetchlazyProducts();
    }, [fetchlazyProducts]);

    return { products, hasMore, isLoading, error, fetchlazyProducts };
};

export default useInfinite;