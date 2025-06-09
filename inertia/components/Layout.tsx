import { toast, ToastContainer } from "react-toastify";
import Navbar from "./Navbar";
import { useEffect } from "react";

interface Props {
  children: React.ReactNode;
  user?: any;
  messages?: {
    success?: string;
    error?: string;
  };
}

export function Layout({ children, user, messages }: Props) {
  useEffect(() => {
    if (messages?.success) {
      toast.success(messages.success);
    }
    if (messages?.error) {
      toast.error(messages.error);
    }
  }, [messages]);

  return (
    <>
      <Navbar user={user} />
      <main>{children}</main>
      <ToastContainer position="bottom-right" />
    </>
  );
}
