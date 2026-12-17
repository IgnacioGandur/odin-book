import {authClient} from "~/lib/auth-client";
import { auth } from "~/lib/auth.server";
import { useFetcher, redirect } from "react-router";
import type { Route } from "./+types/Login";
import styles from "./Login.module.css";
import { isAPIError } from "better-auth/api";
import ValidationErrors from "~/components/validation-errors/ValidationErrors";

export async function action({ request }: Route.ActionArgs) {
    const formData = await request.formData();
    const identifier = formData.get("identifier") as string;
    const password = formData.get("password") as string;

    try {
        const { headers } = identifier!.includes("@")
            ? await auth.api.signInEmail({
                  returnHeaders: true,
                  body: {
                      email: identifier,
                      password,
                  },
              })
            : await auth.api.signInUsername({
                  returnHeaders: true,
                  body: {
                      username: identifier,
                      password,
                  },
              });

        if (headers.getSetCookie().length === 0) {
            return {
                success: false,
                message: "We were not able to sign you in.",
            };
        }

        return redirect("/dashboard", { headers });
    } catch (e) {
        console.error("Error while signing in: ", e);
        if (isAPIError(e)) {
            return {
                success: false,
                message: e.message,
            };
        }

        throw e;
    }
}

export default function Login({}: Route.ComponentProps) {
    const fetcher = useFetcher<typeof action>();

    async function githubSignIn() {
        await authClient.signIn.social({
            provider:'github',
            callbackURL: '/'
        });
    }

    return (
        <main className={styles.login}>
            <h1>Login page</h1>
            {fetcher.data?.success === false && (
                <ValidationErrors message={fetcher.data.message} />
            )}
            <fetcher.Form method="post">
                <label htmlFor="identifier">Username or Email</label>
                <input
                    type="text"
                    name="identifier"
                    id="identifier"
                    placeholder="john.doe"
                />
                <label htmlFor="password">Password</label>
                <input type="text" name="password" id="password" required />
                <button type="submit">Login</button>
            </fetcher.Form>
            <button onClick={githubSignIn}>Sign in with your Github account</button>
        </main>
    );
}
