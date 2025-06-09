import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useForm, usePage } from "@inertiajs/react";
import { UserCircle } from "lucide-react";
import Navigation from "~/components/Navigation";

interface Props {
  children: React.ReactNode;
}

const userNavigation = [
  { name: "Your Profile", href: "/profiles" },
  { name: "Settings", href: "#" },
  { name: "Sign out", href: "#" },
];

export default function AppLayout(props: Props) {
  const { children } = props;
  const { user } = usePage<any>().props;
  const { post } = useForm();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-neutral-50 px-4 md:px-6">
        <Navigation />

        <div className="flex w-full items-center justify-end">
          <Menu as="div" className="relative ml-3">
            <div>
              <MenuButton className="relative flex max-w-xs items-center rounded-full bg-neutral-200 p-2">
                <UserCircle className="h-5 w-5" />
                <span className="sr-only">Toggle user menu</span>
              </MenuButton>
            </div>
            <MenuItems
              transition
              className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
            >
              {userNavigation.map((item) => (
                <MenuItem key={item.name}>
                  <a
                    href={item.href}
                    className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                  >
                    {item.name}
                  </a>
                </MenuItem>
              ))}
            </MenuItems>
          </Menu>
        </div>
      </header>

      <main className="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 p-4 md:gap-8 md:p-10">
        {children}
      </main>
    </div>
  );
}
