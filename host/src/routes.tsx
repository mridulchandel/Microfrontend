import React from "react";
import { createBrowserRouter } from "react-router-dom";
import DynamicRemote from "./components/DynamicRemote";
import remotes from "./remotes.config.json";

const Home: React.FC = () => <h2>Host Home</h2>;

const remoteRoutes = remotes.map((r) => ({
    path: r.route,
    element: <DynamicRemote name={r.name} module={r.module} />,
}));

export const router = createBrowserRouter([{ path: "/", element: <Home /> }, ...remoteRoutes]);
