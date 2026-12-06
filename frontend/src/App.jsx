import { useEffect } from "react";
import Nav from "./components/Nav";
import ContactCopyright from "./components/ContactCopyright";
import Mainroutes from "./routes/Mainroutes";
import RouteHistoryGuard from "./routes/RouteHistoryGuard";
import { useDispatch } from "react-redux";
import { asynccurrentuser } from "./store/actions/userActions";

const App = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(asynccurrentuser());
    }, [dispatch]);

    return (
        <div className="app-shell py-10 w-screen shadow-[0_20px_50px_rgba(11,19,43,0.4)] bg-[rgba(11,19,43,0.4)] px-[10%] font-thin">
            <RouteHistoryGuard />
            <Nav />
            <Mainroutes />
            <footer className="site-footer mx-auto mt-10 w-full max-w-6xl rounded-xl border border-stone-200 bg-white p-5 text-stone-700 shadow-sm">
                <ContactCopyright />
            </footer>
        </div>
    );
};

export default App;