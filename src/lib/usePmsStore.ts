"use client";

import { useEffect, useState } from "react";
import {
  PMS_STORE_EVENT,
  readPmsStore,
} from "@/lib/pmsStore";
import type { PmsStoreState } from "@/types/pms";

export function usePmsStore() {
  const [state, setState] = useState<PmsStoreState>({ tasks: [], feedback: [] });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function refresh() {
      setState(readPmsStore());
      setReady(true);
    }
    refresh();
    window.addEventListener(PMS_STORE_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(PMS_STORE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return { ...state, ready };
}
