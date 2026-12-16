import { redirect } from "react-router";
import { auth } from "~/lib/auth.server";
import type { Route } from "./+types/RedirectIfLogged";
import type { ReactNode } from "react";

export async function loader({ request }: Route.LoaderArgs) {
    const session = await auth.api.getSession({ headers: request.headers });

    if (session) {
        return redirect("/dashboard");
    }

    return null;
}

export function RedirectIfLogged({ children }: { children: ReactNode }) {
    return children;
}
