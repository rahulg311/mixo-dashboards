
import { useEffect, useState } from "react";

export const useSSE = (url: string) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const es = new EventSource(url);
    es.onmessage = (e) => setData(JSON.parse(e.data));
    return () => es.close();
  }, [url]);

  return data;
};
