import { useEffect, useState } from "react";

export const  useOfflineCheck = () => {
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

  const checkInternetConnection = () => {
    fetch("https://www.google.com/favicon.ico?_t=" + new Date().getTime(), {
      cache: "no-store",
      mode: "no-cors",
    }).then(()=>{
        setIsOffline(false);
    }).catch(()=>{
        setIsOffline(true);
    })
  };
  const intervalId = setInterval(checkInternetConnection, 5000);

  return {isOffline,isOfflineNav};
};
