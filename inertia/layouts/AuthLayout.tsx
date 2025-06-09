import { Link, usePage } from "@inertiajs/react";
import { Route } from "lucide-react";
import { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";

interface Props {
  children: React.ReactNode;
}

export default function AuthLayout(props: Props) {
  const { children } = props;

  console.log(usePage().props);

  const { flash = {} } = usePage().props as {
    flash?: { success?: string; error?: string };
  };

  useEffect(() => {
    if (flash.success) toast.success(flash.success);
    if (flash.error) toast.error(flash.error);
  }, [flash.success, flash.error]);

  return (
    <div>
      <header>
        <nav className="flex items-center justify-between p-6 lg:px-8">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">PlotMyCourse</span>
              <Route className="h-8 w-auto" />
            </Link>
          </div>
          <div className="flex flex-1 justify-end gap-4">
            <Link
              href="/register"
              className="text-sm leading-6 font-semibold text-slate-900"
            >
              Register
            </Link>
            <Link
              href="/login"
              className="text-sm leading-6 font-semibold text-slate-900"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>
      <div className="p-6 lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          {children}
        </div>
      </div>

      <ToastContainer position="top-right" />
    </div>
  );
}
