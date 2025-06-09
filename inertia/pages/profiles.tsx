import { useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import { LayoutAccount } from "~/components/LayoutAccount";
import { Dialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";

export default function Profiles() {
  const { user } = usePage<any>().props;
  const {
    data,
    setData,
    put,
    delete: destroy,
  } = useForm({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
  });

  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    put("/profiles");
  };

  const handleDeleteAccount = () => {
    destroy("/profiles", {
      onSuccess: () => {
        window.location.reload();
      },
    });
  };

  return (
    <LayoutAccount>
      <div className="mt-8 max-w-2xl px-4">
        <h1 className="text-3xl font-bold text-slate-900">
          Personal information
        </h1>
        <p className="mt-2 text-slate-600">
          Provide your information so that your account can operate correctly.
        </p>

        {user ? (
          <>
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  First Name
                </label>
                <input
                  type="text"
                  value={data.firstName}
                  onChange={(e) => setData("firstName", e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Last Name
                </label>
                <input
                  type="text"
                  value={data.lastName}
                  onChange={(e) => setData("lastName", e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  value={user.email}
                  className="w-full rounded-md border border-slate-300 bg-gray-100 px-3 py-2 text-slate-500"
                  disabled
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="rounded-md bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="rounded-md border border-red-600 px-4 py-2 text-red-600 transition hover:bg-red-50"
                >
                  Delete account
                </button>
              </div>
            </form>
            <Dialog.Root open={isOpen} onOpenChange={(e) => setIsOpen(e.open)}>
              <Portal>
                <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/10 backdrop-blur-sm" />
                <Dialog.Positioner className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <Dialog.Content className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                    <Dialog.Title className="text-lg font-bold text-gray-900">
                      Confirm Account Deletion
                    </Dialog.Title>
                    <Dialog.Description className="mt-2 text-sm text-gray-600">
                      Are you sure you want to delete your account? This action
                      cannot be undone.
                    </Dialog.Description>
                    <div className="mt-6 flex justify-end space-x-4">
                      <Dialog.CloseTrigger asChild>
                        <button
                          type="button"
                          className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100"
                        >
                          Cancel
                        </button>
                      </Dialog.CloseTrigger>
                      <button
                        onClick={handleDeleteAccount}
                        className="rounded-md bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
                      >
                        Yes, Delete
                      </button>
                    </div>
                  </Dialog.Content>
                </Dialog.Positioner>
              </Portal>
            </Dialog.Root>
          </>
        ) : (
          <div className="mt-4">
            <p className="text-red-500">You are not logged in.</p>
          </div>
        )}
      </div>
    </LayoutAccount>
  );
}
