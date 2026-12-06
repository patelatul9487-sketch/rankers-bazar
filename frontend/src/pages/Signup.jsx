import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";
import { useDispatch } from "react-redux";
import { asyncsignupuser } from "../store/actions/userActions";
const Signup = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const SignupHandler = async (user) => {
        user.id = nanoid();
        user.isAdmin = false;
        user.cart = [];
        setError("");
        setIsSubmitting(true);
        try {
            const created = await dispatch(asyncsignupuser(user));
            if (created) {
                navigate("/signin", { replace: true });
            } else {
                setError("An account with this email already exists.");
            }
        } catch {
            setError("Sign up failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <form onSubmit={handleSubmit(SignupHandler)} className="responsive-form w-auto  p-5">
            <input
                {...register("username", { required: true })}
                className="w-full text-3xl mb-5 p-2 border-b outline-0"
                type="text"
                placeholder="username"
            />

            <input
                {...register("email", { required: true })}
                className="w-full text-3xl mb-5 p-2 border-b outline-0"
                type="email"
                placeholder="your gmail"
            />
            <input
                {...register("password", { required: true })}
                className="w-full text-3xl mb-5 p-2 border-b outline-0"
                type="password"
                placeholder="********"
            />
            <button
                className="text-white rounded mt-5 text-3xl px-5 py-3 bg-red-400 disabled:opacity-60"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Creating account..." : "Sign up"}
            </button>
            {error && <p className="mt-3 text-red-600" role="alert">{error}</p>}
            <p className="mt-3">
                Already have an account?{" "}
                <Link className="text-red-900" to="/signin" replace>
                    Signin
                </Link>
            </p>
        </form>
    );
};

export default Signup;