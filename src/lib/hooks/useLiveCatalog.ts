"use client";

import { useEffect, useState, useCallback } from "react";

interface LiveService {
  id: string;
  categoryId: string;
  nameGu: string;
  nameEn: string;
  rateInr: number;
  displayOrder: number;
  isActive: boolean;
}

export function useLiveCatalog() {
  const [servicesById, setServicesById] = useState<Record<string, LiveService>>({});

  useEffect(() => {
    let mounted = true;
    fetch("/api/catalog/services")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!mounted || !Array.isArray(data?.services)) return;
        const map: Record<string, LiveService> = {};
        for (const s of data.services) {
          map[s.id] = s;
        }
        setServicesById(map);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const getRate = useCallback(
    (code: string, fallbackInr: number) => {
      const found = servicesById[code];
      return found ? found.rateInr : fallbackInr;
    },
    [servicesById]
  );

  const isServiceActive = useCallback(
    (code: string) => {
      const found = servicesById[code];
      return found ? found.isActive : true;
    },
    [servicesById]
  );

  return { servicesById, getRate, isServiceActive };
}
