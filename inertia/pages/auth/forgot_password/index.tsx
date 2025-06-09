import { useForm, usePage } from "@inertiajs/react";
import { Info, Loader } from "lucide-react";
import { ReactNode } from "react";
import AuthLayout from "~/layouts/AuthLayout";

export default function ForgotPassword() {
  const { isSent } = usePage<any>().props as {
    isSent: boolean;
  };
  const form = useForm({
    email: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    form.post("/forgot-password", {
      onSuccess: () => form.reset(),
      preserveScroll: true,
    });
  };

  return (
    <main>
      <div className="flex flex-col space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Forgot Your Password?
        </h1>
        <p className="text-sm">
          No worries! Enter your email below and, if we found a matching
          account, we will send you a password reset link.
        </p>
      </div>

      {isSent && (
        <div className="alert alert-success mt-4 flex items-start gap-3 rounded-md border border-green-300 bg-green-100 p-4 text-green-800">
          <Info className="mt-1 h-5 w-5 text-green-600" />
          <div>
            <div className="font-semibold">Please Check Your Email</div>
            <p className="text-sm">
              We have sent a password reset link to your email. Please check
              your inbox and click on the link to reset your password.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          type="email"
          value={form.data.email}
          onChange={(e) => form.setData("email", e.target.value)}
          className="border-input bg-background focus:ring-primary w-full max-w-xs rounded-lg border px-4 py-2 text-sm shadow-sm focus:border-transparent focus:ring-2 focus:outline-none"
        />
        <button type="submit" className="btn btn-primary w-full max-w-xs">
          {form.processing && <Loader className="h-4 w-4 animate-spin" />}
          Email Reset Link
        </button>
      </form>
    </main>
  );
}

ForgotPassword.layout = (page: ReactNode) => <AuthLayout>{page}</AuthLayout>;
