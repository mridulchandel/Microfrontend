import React, { useEffect, useState } from "react";
import { loadRemoteComponent } from "../utils/loadRemote";

interface Props {
    name: string;
    module: string;
}

const DynamicRemote: React.FC<Props> = ({ name, module }) => {
    const [Component, setComponent] = useState<React.ComponentType | null>(null);

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadRemoteComponent(name, module)
            .then((comp) => setComponent(() => comp))
            .catch((err) => {
                console.error("REMOTE LOAD ERROR:", err);
                setError("Failed to load remote");
            });
    }, [name, module]);

    if (error) return <div>{error}</div>;
    if (!Component) return <div>Loading remote...</div>;

    return <Component />;
};

export default DynamicRemote;
