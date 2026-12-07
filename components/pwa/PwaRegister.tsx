"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    if (process.env.NODE_ENV !== "production") {
      const cleanDevelopmentCache = async () => {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));
        await caches.delete("english-to-be-v1");
      };
      void cleanDevelopmentCache().catch(() => {});
      return;
    }

    const registerWorker = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", {
          scope: "/"
        });
      } catch {
        // Ошибка регистрации не должна ломать приложение.
      }
    };

    void registerWorker();
  }, []);

  return null;
}
