import { registerRemotes, loadRemote } from "@module-federation/runtime";

type RemoteConfig = {
    name: string;
    url: string;
};

let initialized = false;

export async function initializeRemotes(remotes: RemoteConfig[]) {
    if (initialized) return;

    registerRemotes(
        remotes.map((r) => ({
            name: r.name,
            entry: r.url,
            type: "module",
            entryGlobalName: r.name,
            shareScope: "default",
            crossorigin: "anonymous",
        })),
    );

    initialized = true;
}

// ✅ helper type
type RemoteModule<T> = {
    default?: T;
} & T;

// ✅ generic loader
export async function loadRemoteComponent<T = any>(remoteName: string, module: string): Promise<T> {
    const mod = await loadRemote(`${remoteName}/${module}`);

    const typedModule = mod as RemoteModule<T>;

    return (typedModule.default ?? typedModule) as T;
}
