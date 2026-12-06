import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncupdateuser } from "../store/actions/userActions";
import { addProductToCart } from "../utils/cart";

const ProductTemplate = ({ p }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.userReducer);
    const [error, setError] = useState("");
    const [isAdding, setIsAdding] = useState(false);

    const AddtoCartHandler = async () => {
        if (!user) {
            navigate("/signin", { replace: true });
            return;
        }

        setError("");
        setIsAdding(true);
        try {
            await dispatch(asyncupdateuser(user.id, addProductToCart(user, p)));
        } catch {
            setError("Could not add this product to your cart.");
        } finally {
            setIsAdding(false);
        }
    };

    return (
        <div className="product-card w-[31%] h-[65vh] shadow-lg p-2 mr-5 mb-5">
            <img
                className="h-[60%] block mx-auto"
                src={p.image}
                alt={p.title}
            />
            <h1 className="text-2xl">{p.title.slice(0, 18)}...</h1>
            <p className="mt-5">{p.description.slice(0, 90)}...</p>
            <div className="flex items-center justify-between gap-2 p-3">
                <Link
                    to={`/update-product/${p.id}`}
                    className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800"
                >
                    More Info
                </Link>
                <button
                    onClick={AddtoCartHandler}
                    className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isAdding}
                >
                    {isAdding ? "Adding..." : "Add to cart"}
                </button>
            </div>
            {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
        </div>
    );
};

export default ProductTemplate;