import type { ReactNode } from "react";
import { auth } from "~/lib/auth.server";
import { redirect } from "react-router";
import type { Route } from "./+types/RedirectIfUnlogged";

export async function loader({ request }: Route.LoaderArgs) {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
        return redirect("/login?");
    }

    return null;
}

export function RedirectIfUnlogged({ children }: { children: ReactNode }) {
    return children;
}
