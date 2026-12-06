import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncsigninuser } from "../store/actions/userActions";
const Signin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const SigninHandler = async (user) => {
        setError("");
        setIsSubmitting(true);
        try {
            const signedIn = await dispatch(asyncsigninuser(user));
            if (signedIn) {
                navigate("/", { replace: true });
            } else {
                setError("Email/username or password is incorrect.");
            }
        } catch {
            setError("Sign in failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <form onSubmit={handleSubmit(SigninHandler)} className="responsive-form w-full h-screen p-5">
            <input
                {...register("identifier", { required: true })}
                className="w-full text-3xl mb-5 p-2 border-b outline-0"
                type="text"
                autoComplete="username"
                aria-label="Email or username"
                placeholder="Email or username"
            />
            <input
                {...register("password", { required: true })}
                className="w-full text-3xl mb-5 p-2 border-b outline-0"
                type="password"
                placeholder="Password"
            />
            <button
                className="text-white rounded mt-5 text-3xl px-5 py-3 bg-red-400 disabled:opacity-60"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
            {error && <p className="mt-3 text-red-600" role="alert">{error}</p>}
            <p className="mt-3">
                Don't have an account?{" "}
                <Link className="text-blue-400" to="/signup" replace>
                    Signup
                </Link>
            </p>
        </form>
    );
};

export default Signin;