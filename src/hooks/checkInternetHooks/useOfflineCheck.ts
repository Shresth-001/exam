import { useEffect, useState } from "react";

export const useOfflineCheck = () => {
  const [isOfflineNav, setIsOfflineNav] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    const checkOnlineStatus = () => {
      setIsOfflineNav(!navigator.onLine);
    };
    checkOnlineStatus();
    const handleOffline = () => setIsOfflineNav(true);
    const handleOnline = () => setIsOfflineNav(false);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  // useEffect(() => {
  //   const checkInternetConnection = async () => {
  //     try {
  //       // "https://www.google.com/favicon.ico?_t=" + new Date().getTime(),
  //       const response = await fetch("https://jsonplaceholder.typicode.com/posts/1",
  //         {
  //           cache: "no-store",
  //           // mode: "no-cors",
  //         }
  //       );
  //       console.log("in fetch ", response)
  //       if (response.ok) {
  //         setIsOffline(false);
  //       } else {
  //         setIsOffline(true);
  //       }
  //     } catch (error) {
  //       setIsOffline(true);
  //       console.error("Network check failed:", error);
  //     }
  //   };
  //   checkInternetConnection();
  //   const intervalId = setInterval(checkInternetConnection, 5000);
  //   return () => clearInterval(intervalId);
  // },[]);
  useEffect(() => {
  let controller: AbortController;

  const checkInternetConnection = async () => {
    controller = new AbortController();
    try {
      const response = await fetch("https://www.google.com/favicon.ico?_t=" + new Date().getTime(), {
        cache: "no-store",
        mode: "no-cors",
        signal: controller.signal,
      });
      setIsOffline(false);
    } catch (error:any) {
      if (error.name !== "AbortError") {
        setIsOffline(true);
      }
    }
  };

  checkInternetConnection();
  const intervalId = setInterval(checkInternetConnection, 5000);
  return () => {
    controller?.abort();
    clearInterval(intervalId);
  };
}, []);
  return { isOffline, isOfflineNav };
};
