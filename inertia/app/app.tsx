/// <reference path="../../adonisrc.ts" />
/// <reference path="../../config/inertia.ts" />

import "../css/app.css";
import { hydrateRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "@adonisjs/inertia/helpers";
import AppLayout from "~/layouts/AppLayout";
import type { ComponentType, ReactNode } from "react";

const appName = import.meta.env.VITE_APP_NAME || "AdonisJS";

createInertiaApp({
  progress: { color: "#5468FF" },

  title: (title) => `${title} - ${appName}`,

  resolve: async (name) => {
    const page = (await resolvePageComponent(
      `../pages/${name}.tsx`,
      import.meta.glob("../pages/**/*.tsx"),
    )) as {
      default: ComponentType & { layout?: (page: ReactNode) => ReactNode };
    };
    page.default.layout =
      page.default.layout ||
      ((page: ReactNode) => <AppLayout>{page}</AppLayout>);

    return page;
  },

  setup({ el, App, props }) {
    const render = (App as any).layout ?? ((page: ReactNode) => page);

    hydrateRoot(el, render(<App {...props} />));
  },
});
