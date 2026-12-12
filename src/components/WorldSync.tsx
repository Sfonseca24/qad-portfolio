"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { getProject } from "@/content/projects";

/**
 * Pone data-world="3d" | "build" en <html> según la ruta.
 * El CSS usa ese atributo para cambiar el acento (con transición) y el fondo.
 */
export default function WorldSync() {
  const pathname = usePathname();

  useEffect(() => {
    let world: "3d" | "build" | "neutral" = "neutral";
    if (pathname.startsWith("/3d")) world = "3d";
    else if (pathname.startsWith("/build")) world = "build";
    else if (pathname.startsWith("/work/")) {
      const p = getProject(pathname.split("/")[2] ?? "");
      if (p) world = p.world === "3d" ? "3d" : "build";
    }
    document.documentElement.dataset.world = world;
  }, [pathname]);

  return null;
}
