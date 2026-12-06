import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";
import { useDispatch } from "react-redux";
import { asynccreateproduct } from "../store/actions/productActions";
const CreateProduct = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm();
    const [error, setError] = useState("");

    const CreateProductHandler = async (product) => {
        product.id = nanoid();
        setError("");
        try {
            await dispatch(asynccreateproduct(product));
            navigate("/", { replace: true });
        } catch {
            setError("Product could not be created. Please try again.");
        }
    };
    return (
        <form
            onSubmit={handleSubmit(CreateProductHandler)}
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
                className="text-white rounded mt-5 text-3xl px-5 py-3 bg-red-400 disabled:opacity-60"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Creating..." : "Create Product"}
            </button>
            {error && <p className="mt-3 text-red-600" role="alert">{error}</p>}
        </form>
    );
};

export default CreateProduct;