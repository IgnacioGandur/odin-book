import { isAPIError } from "better-auth/api";
import { auth } from "~/lib/auth.server";
import { useFetcher, redirect } from "react-router";
import type { Route } from "./+types/Register";
import styles from "./Register.module.css";
import { useEffect } from "react";
import ValidationErrors from "~/components/validation-errors/ValidationErrors";

type FormFields = {
    email: string;
    password: string;
    name: string;
    username: string;
};

export async function action({ request }: Route.ActionArgs) {
    const formData = await request.formData();
    const values = Object.fromEntries(formData) as FormFields;
    const { email, username, password, name } = values;

    try {
        const { headers } = await auth.api.signUpEmail({
            body: {
                email,
                name,
                password,
                username,
                image: `https://ui-avatars.com/api/?name=${name}&background=random`,
            },
            returnHeaders: true,
        });

        if (headers.getSetCookie().length === 0) {
            return {
                success: false,
                message: "Could not create your account.",
            };
        }

        return redirect("/dashboard", { headers });
    } catch (e) {
        if (isAPIError(e)) {
            return {
                success: false,
                message: e.message,
            };
        }

        throw e;
    }
}

export default function Register({}: Route.ComponentProps) {
    const fetcher = useFetcher<typeof action>();

    useEffect(() => {
        console.log("fetcher  data: ", fetcher.data);
    }, [fetcher.data]);

    return (
        <main className={styles.register}>
            <header>
                <h1>This is the register page</h1>
            </header>
            {fetcher.data && fetcher.data.success === false ? (
                <ValidationErrors message={fetcher.data.message} />
            ) : null}
            <fetcher.Form method="post">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="something@mail.com"
                    defaultValue="something@gmail.com"
                />
                <label htmlFor="password">Password</label>
                <input type="text" name="password" id="password" />
                <label htmlFor="name">Names</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="John Doe"
                />
                <label htmlFor="username">Username</label>
                <input
                    type="text"
                    name="username"
                    id="username"
                    placeholder="john.doe"
                />
                <button type="submit">Register</button>
            </fetcher.Form>
        </main>
    );
}
