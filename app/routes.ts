import {
    type RouteConfig,
    index,
    route,
    layout,
} from "@react-router/dev/routes";

export default [
    layout("./layouts/RedirectIfLogged.tsx", [
        route("register", "routes/register/Register.tsx"),
        route("login", "routes/login/Login.tsx"),
        index("routes/home/Home.tsx"),
    ]),
    layout("./layouts/RedirectIfUnlogged.tsx", [
        route("dashboard", "routes/dashboard/Dashboard.tsx"),
        route("logout", "routes/logout.tsx"),
    ]),
    route("api/auth/*", "routes/api.auth.$.ts"),
] satisfies RouteConfig;
