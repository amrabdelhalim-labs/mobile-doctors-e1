import { useEffect } from 'react';

const useScript = url => {
  useEffect(() => {
    if (!url || typeof document === 'undefined') {
      return undefined;
    }

    const script = document.createElement('script');

    script.src = url;
    script.async = true;

    document.body.appendChild(script);

    return () => {
      script.remove();
    }
  }, [url]);
};

export default useScript;
