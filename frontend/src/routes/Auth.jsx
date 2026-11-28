import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const Auth = ({ children, adminOnly = false }) => {
    const { user, isInitialized } = useSelector((state) => state.userReducer);
    if (!isInitialized) {
        return (
            <p className="p-4 text-center" role="status">
                Checking your account...
            </p>
        );
    }
    if (!user) return <Navigate to="/signin" replace />;
    if (adminOnly && !user.isAdmin) return <Navigate to="/" replace />;
    return children;
};

export default Auth;