import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const Unauth = (props) => {
    const { user, isInitialized } = useSelector((state) => state.userReducer);
    if (!isInitialized) {
        return (
            <p className="p-4 text-center" role="status">
                Checking your account...
            </p>
        );
    }
    return !user ? props.children : <Navigate to="/" replace />;
};

export default Unauth;