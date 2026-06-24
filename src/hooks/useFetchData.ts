import { useEffect, useState } from "react";

export const useFetchData = <T>(url: string) => {
  const [userData, setUserData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>();
  const [isLoading, setIsLoading] = useState(true);
  const fetchData = async (BASE_URL: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(BASE_URL);
      if (!res.ok) {
        throw new Error("API error");
      }
      const data = await res.json();
      setIsLoading(false);
      setUserData(data.results[0]);
    } catch (e) {
      setError(e as Error);
      setIsLoading(false);
      alert("bad happened");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData(url);
    }, 0);

    return () => {
      clearInterval(timer);
    };
  }, [url]);

  return { userData, error, isLoading };
};
