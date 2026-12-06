import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";

const RouteHistoryGuard = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const navigationType = useNavigationType();
    const history = useRef({ routes: [], index: -1 });

    useLayoutEffect(() => {
        const route = `${location.pathname}${location.search}${location.hash}`;
        const currentHistory = history.current;

        if (currentHistory.index < 0) {
            currentHistory.routes = [route];
            currentHistory.index = 0;
            return;
        }

        if (navigationType === "POP") {
            const routeIndex = currentHistory.routes.indexOf(route);
            if (routeIndex >= 0) {
                currentHistory.index = routeIndex;
            } else {
                currentHistory.routes = [route];
                currentHistory.index = 0;
            }
            return;
        }

        if (navigationType === "PUSH") {
            const activeRoutes = currentHistory.routes.slice(
                0,
                currentHistory.index + 1,
            );
            const previousIndex = activeRoutes.indexOf(route);

            if (previousIndex >= 0) {
                navigate(previousIndex - currentHistory.index - 1);
                return;
            }

            currentHistory.routes = [...activeRoutes, route];
            currentHistory.index = currentHistory.routes.length - 1;
            return;
        }

        const existingIndex = currentHistory.routes.indexOf(route);
        if (existingIndex >= 0 && existingIndex !== currentHistory.index) {
            navigate(existingIndex - currentHistory.index);
            return;
        }

        currentHistory.routes[currentHistory.index] = route;
    }, [
        location.hash,
        location.pathname,
        location.search,
        navigationType,
        navigate,
    ]);

    return null;
};

export default RouteHistoryGuard;
