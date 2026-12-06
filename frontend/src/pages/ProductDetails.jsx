import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "../api/config";
import {
    asyncdeleteproduct,
    asyncupdateproduct,
} from "../store/actions/productActions";
import { asyncupdateuser } from "../store/actions/userActions";
import { lazyloadproduct } from "../store/reducers/productSlice";
import { addProductToCart } from "../utils/cart";

const rupeeFormatter = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

const ProductDetails = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useSelector((state) => state.userReducer);
    const { products } = useSelector((state) => state.productReducer);
    const product = products.find((p) => String(p.id) === id);
    const [isLoadingProduct, setIsLoadingProduct] = useState(!product);
    const [isAddingToCart, setIsAddingToCart] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [productError, setProductError] = useState("");
    const [actionError, setActionError] = useState("");
    const {
        register,
        handleSubmit,
        reset,
        formState: { isSubmitting },
    } = useForm();

    useEffect(() => {
        if (product) {
            setIsLoadingProduct(false);
            setProductError("");
            reset({
                image: product.image,
                title: product.title,
                price: product.price,
                category: product.category,
                description: product.description,
            });
            return;
        }

        let isActive = true;
        setIsLoadingProduct(true);
        setProductError("");
        axios
            .get(`/products/${id}`)
            .then(({ data }) => {
                if (data?.id === undefined || data?.id === null) {
                    throw new Error("The product response is invalid.");
                }
                if (isActive) dispatch(lazyloadproduct([data]));
            })
            .catch((error) => {
                console.error("Failed to load product:", error);
                if (isActive) {
                    setProductError("This product could not be found.");
                }
            })
            .finally(() => {
                if (isActive) setIsLoadingProduct(false);
            });

        return () => {
            isActive = false;
        };
    }, [dispatch, id, product, reset]);

    const AddToCartHandler = async () => {
        if (!user) {
            navigate("/signin", { replace: true });
            return;
        }
        if (!product) return;

        setActionError("");
        setIsAddingToCart(true);
        try {
            await dispatch(
                asyncupdateuser(user.id, addProductToCart(user, product)),
            );
        } catch {
            setActionError("Could not add this product to your cart.");
        } finally {
            setIsAddingToCart(false);
        }
    };

    const UpdateProductHandler = async (updatedProduct) => {
        if (!product) return;
        try {
            await dispatch(asyncupdateproduct(product.id, updatedProduct));
            setActionError("");
        } catch {
            setActionError("Product changes could not be saved.");
        }
    };
    const DeleteHandler = async () => {
        if (!window.confirm("Delete this product? This cannot be undone.")) {
            return;
        }

        setIsDeleting(true);
        try {
            await dispatch(asyncdeleteproduct(id));
            navigate("/", { replace: true });
        } catch {
            setActionError("Product could not be deleted.");
        } finally {
            setIsDeleting(false);
        }
    };

    if (isLoadingProduct) {
        return (
            <p className="p-4 text-center" role="status">
                Loading product...
            </p>
        );
    }

    if (productError || !product) {
        return (
            <div className="p-4 text-center" role="alert">
                <p>{productError || "This product could not be found."}</p>
                <Link className="text-blue-600 underline" to="/">
                    Back to products
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="product-details-card w-full shadow-lg mr-5 mb-5 p-5">
                <img
                    className="product-details-image h-[40vh] block mx-auto"
                    src={product?.image}
                    alt={product.title}
                />
                <h1 className="text-4xl">{product?.title}</h1>
                <p className="mt-5">{product?.description}</p>
                <p className="my-5 text-red-400 text-5xl">
                    Rs. {rupeeFormatter.format(Number(product.price))}
                </p>
                {actionError && (
                    <p className="text-red-700" role="alert">
                        {actionError}
                    </p>
                )}
                <div className="flex justify-between items-center p-3">
                    <button
                        className="text-yellow-400"
                        onClick={AddToCartHandler}
                        type="button"
                        disabled={isAddingToCart}
                    >
                        {isAddingToCart ? "Adding..." : "Add to cart"}
                    </button>
                </div>
            </div>

            {/*  */}
            {user?.isAdmin && (
                <form
                    onSubmit={handleSubmit(UpdateProductHandler)}
                    className="responsive-form w-full p-5"
                >
                    <input
                        {...register("image", { required: true })}
                        className="w-full text-3xl mb-5 p-2 border-b outline-0"
                        type="url"
                        required
                        placeholder="Product Image URL"
                    />

                    <input
                        {...register("title", { required: true })}
                        className="w-full text-3xl mb-5 p-2 border-b outline-0"
                        type="text"
                        required
                        placeholder="Product Title"
                    />
                    <input
                        {...register("price", {
                            required: true,
                            valueAsNumber: true,
                            min: 0,
                        })}
                        className="w-full text-3xl mb-5 p-2 border-b outline-0"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        placeholder="0.00"
                    />
                    <input
                        {...register("category", { required: true })}
                        className="w-full text-3xl mb-5 p-2 border-b outline-0"
                        type="text"
                        required
                        placeholder="Product Category"
                    />
                    <textarea
                        {...register("description", { required: true })}
                        className="w-full text-3xl mb-5 p-2 border-b outline-0"
                        required
                        placeholder="Product Description Here..."
                    ></textarea>
                    <button
                        className="text-white rounded mt-5 text-3xl px-5 py-3 bg-blue-400 disabled:opacity-60"
                        disabled={isSubmitting || isDeleting}
                    >
                        {isSubmitting ? "Updating..." : "Update Product"}
                    </button>
                    <br />
                    <br />
                    <button
                        onClick={DeleteHandler}
                        type="button"
                        className="text-white rounded mt-5 text-3xl px-5 py-3 bg-red-400"
                        disabled={isSubmitting || isDeleting}
                    >
                        {isDeleting ? "Deleting..." : "Delete Product"}
                    </button>
                </form>
            )}
        </div>
    );
};

export default ProductDetails;