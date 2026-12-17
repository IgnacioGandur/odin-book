import { redirect, useFetcher } from "react-router";
import { auth } from "~/lib/auth.server";
import type { Route } from "./+types/Dashboard";
import styles from "./Dashboard.module.css";

export async function loader({ request }: Route.LoaderArgs) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    console.log("The content of session is: ", session);

    if (!session) {
        throw redirect("/login");
    }
}

export async function action({}: Route.ActionArgs) {}

export default function Dashboard({}: Route.ComponentProps) {
    const fetcher = useFetcher();

    return (
        <main className={styles.dashboard}>
            <h1>Dashboard page</h1>
            <fetcher.Form method="post" action="/logout">
                <button type="submit">Logout</button>
            </fetcher.Form>
        </main>
    );
}
