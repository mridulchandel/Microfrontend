// src/RemotePage.tsx
import React, { Suspense } from "react";

const Button = React.lazy(() => import("host/Button"));

const RemotePage: React.FC = () => {
    return (
        <div>
            <h2>Remote Microfrontend</h2>

            <Suspense fallback={<div>Loading Button...</div>}>
                <Button
                    label="Click Me (Host Button)"
                    onClick={() => alert("Clicked from Remote")}
                />
            </Suspense>
        </div>
    );
};

export default RemotePage;
