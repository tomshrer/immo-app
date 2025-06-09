import { Link, useForm, usePage } from "@inertiajs/react";
import { Info, Loader } from "lucide-react";
import { ReactNode } from "react";
import AuthLayout from "~/layouts/AuthLayout";

export default function ResetPassword() {
  const { value, isValid, email } = usePage<any>().props as {
    value: string;
    isValid: boolean;
    email: string | null;
  };
  const form = useForm({
    value: value,
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    form.post("/forgot-password/reset", {
      onSuccess: () => form.reset(),
      preserveScroll: true,
    });
  };

  return (
    <main>
      <div className="flex flex-col space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Reset Your Password?
        </h1>
        <p className="text-sm">Please enter your desired new password below</p>
      </div>

      {!isValid ? (
        <div>
          <div className="alert alert-success mt-4 flex items-start gap-3 rounded-md border border-green-300 bg-green-100 p-4 text-green-800">
            <Info className="mt-1 h-5 w-5 text-green-600" />
            <div>
              <div className="font-semibold">Password Reset Link Invalid</div>
              <p className="text-sm">
                This password reset link is invalid or has expired. Please try
                again.
              </p>
            </div>
          </div>

          <button className="mt-3 flex">
            <Link href="/forgot-password">Request New Password Reset Link</Link>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Password"
            type="password"
            value={form.data.password}
            onChange={(e) => form.setData("password", e.target.value)}
            className="border-input bg-background focus:ring-primary w-full max-w-xs rounded-lg border px-4 py-2 text-sm shadow-sm focus:border-transparent focus:ring-2 focus:outline-none"
          />
          <button type="submit" className="btn btn-primary w-full max-w-xs">
            {form.processing && <Loader className="h-4 w-4 animate-spin" />}
            Reset Password
          </button>
        </form>
      )}
    </main>
  );
}

ResetPassword.layout = (page: ReactNode) => <AuthLayout>{page}</AuthLayout>;
