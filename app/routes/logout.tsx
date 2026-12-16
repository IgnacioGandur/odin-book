import { redirect } from "react-router";
import type { Route } from "./+types/logout";
import { auth } from "~/lib/auth.server";

export function loader() {
    return redirect("/");
}

export async function action({ request }: Route.ActionArgs) {
    const { headers } = await auth.api.signOut({
        returnHeaders: true,
        headers: request.headers,
    });

    return redirect("/login", { headers });
}
