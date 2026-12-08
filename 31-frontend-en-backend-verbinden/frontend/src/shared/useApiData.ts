import { useEffect, useState } from "react";

export type ApiState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

// Haalt gegevens op wanneer de component verschijnt en telkens `key` verandert.
export function useApiData<T>(
  key: string,
  load: () => Promise<T>,
): ApiState<T> & { reload: () => void } {
  const [state, setState] = useState<ApiState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    load()
      .then((data) => {
        if (!ignore) {
          setState({ status: "success", data });
        }
      })
      .catch((error: unknown) => {
        if (!ignore) {
          setState({
            status: "error",
            message: error instanceof Error ? error.message : "Onbekende fout.",
          });
        }
      });

    return () => {
      ignore = true;
    };
    // We laden opnieuw wanneer de sleutel verandert of na een klik op Opnieuw proberen.
    // `load` staat bewust niet in de lijst: het is bij elke render een nieuwe functie.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);

  function reload() {
    setState({ status: "loading" });
    setAttempt(attempt + 1);
  }

  return { ...state, reload };
}
