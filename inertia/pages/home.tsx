import { Link, useForm, usePage } from "@inertiajs/react";
import Header from "~/components/Header";

export default function Home() {
  const { user } = usePage<any>().props;
  const { post } = useForm();

  return (
    <div>
      <h1 className="text-3xl font-bold underline">
        Hello world! {user?.email}
      </h1>
      <Link href="/posts">Voir les posts</Link>
      <div>
        {user ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              post("/logout", {
                onSuccess: () => window.location.reload(),
              });
            }}
            className="scale-y-95 px-4 py-2 font-medium tracking-tight antialiased"
          >
            <button type="submit">Sign out</button>
          </form>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </div>
    </div>
  );
}
