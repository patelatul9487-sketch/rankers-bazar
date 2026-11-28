import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
    asyncdeleteuser,
    asynclogoutuser,
    asyncupdateuser,
} from "../store/actions/userActions";
const Settings = () => {
    const { user } = useSelector((state) => state.userReducer);
    const dispatch = useDispatch();
    const [error, setError] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { isSubmitting },
    } = useForm();

    useEffect(() => {
        reset({
            username: user?.username ?? "",
            email: user?.email ?? "",
            password: user?.password ?? "",
        });
    }, [user, reset]);

    const UpdateHandler = async (updatedUser) => {
        setError("");
        try {
            await dispatch(asyncupdateuser(user.id, updatedUser));
        } catch {
            setError("Your profile could not be updated. Please try again.");
        }
    };

    const DeleteHandler = async () => {
        if (
            !window.confirm(
                "Are you sure you want to delete your account? This cannot be undone.",
            )
        ) {
            return;
        }

        setError("");
        setIsDeleting(true);
        try {
            await dispatch(asyncdeleteuser(user.id));
        } catch {
            setError("Your account could not be deleted. Please try again.");
        } finally {
            setIsDeleting(false);
        }
    };

    const LogoutHandler = () => {
        setError("");
        try {
            dispatch(asynclogoutuser());
        } catch {
            setError("You could not be logged out. Please try again.");
        }
    };

    return (
        <div className="relative flex w-full justify-center pt-8 pb-7">
            <form
                onSubmit={handleSubmit(UpdateHandler)}
                className="responsive-form settings-form flex-col rounded-3xl border border-white p-5 shadow-[0_20px_50px_rgba(11,19,43,0.4)] bg-[rgba(11,19,43,0.4)]"
            >
                <h2 className="text-2xl font-semibold text-gray-700 sm:text-3xl">
                    👤 User profile
                </h2>
                <p className="mt-1 mb-5 text-violet-900">Update your details</p>
                {error && (
                    <p className="mt-3 text-red-700" role="alert">
                        {error}
                    </p>
                )}
                <label className="mb-1" htmlFor="settings-username">
                    Username
                </label>
                <input
                    {...register("username", { required: true })}
                    id="settings-username"
                    className="mb-4 w-full rounded-2xl border p-3 text-lg outline-0"
                    type="text"
                    autoComplete="username"
                    placeholder="john-doe"
                />

                <label className="mb-1" htmlFor="settings-email">
                    Email
                </label>
                <input
                    {...register("email", { required: true })}
                    id="settings-email"
                    className="mb-4 w-full rounded-2xl border p-3 text-lg"
                    type="email"
                    autoComplete="email"
                    placeholder="john@doe.com"
                />

                <label className="mb-1" htmlFor="settings-password">
                    Password
                </label>
                <input
                    {...register("password", { required: true })}
                    id="settings-password"
                    className="mb-4 w-full rounded-2xl border p-3 text-lg outline-0"
                    type="password"
                    autoComplete="new-password"
                    placeholder="********"
                />
                <button
                    className="mt-2 w-full rounded-2xl bg-blue-500 px-5 py-3 text-lg text-white hover:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Updating..." : "Update User"}
                </button>
                <div className="settings-actions mt-5 flex flex-wrap justify-center gap-4">
                    <button
                        type="button"
                        onClick={LogoutHandler}
                        className="rounded-3xl bg-blue-950 px-6 py-3 text-lg text-white hover:scale-[0.98] disabled:opacity-60"
                        disabled={isSubmitting || isDeleting}
                    >
                        Logout User
                    </button>
                    <button
                        type="button"
                        onClick={DeleteHandler}
                        className="rounded-3xl bg-red-900 px-6 py-3 text-lg text-white hover:scale-[0.98] active:scale-90 disabled:opacity-60"
                        disabled={isSubmitting || isDeleting}
                    >
                        {isDeleting ? "Deleting..." : "Delete User"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Settings;