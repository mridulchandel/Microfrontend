import remotes from "./remotes.config.json";
import { initializeRemotes } from "./utils/loadRemote";

export async function bootstrap() {
    await initializeRemotes(remotes);
}
