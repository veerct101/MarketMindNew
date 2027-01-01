import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getWatchlist } from "./newsApi";
import { useUser } from "./UserContext";

const WatchlistContext = createContext({
  watchlist: [],
  setWatchlist: () => {},
  refreshWatchlist: async () => {},
});

/**
 * Provides shared watchlist state across the app so GET /api/watchlist
 * is fetched once per session instead of once per WatchToggle instance.
 */
export function WatchlistProvider({ children }) {
  const { user } = useUser();
  const [watchlist, setWatchlist] = useState([]);

  const userKey = user?._id || user?.id || user?.email || null;

  const refreshWatchlist = useCallback(async () => {
    if (!userKey) {
      setWatchlist([]);
      return;
    }

    try {
      const res = await getWatchlist();
      if (res && res.success && Array.isArray(res.data)) {
        setWatchlist(res.data);
      }
    } catch (err) {
      console.error("[Watchlist Context Fetch Error]:", err);
    }
  }, [userKey]);

  useEffect(() => {
    refreshWatchlist();
  }, [refreshWatchlist]);

  useEffect(() => {
    const handleWatchlistUpdate = () => {
      refreshWatchlist();
    };

    window.addEventListener("watchlist-updated", handleWatchlistUpdate);
    return () => {
      window.removeEventListener("watchlist-updated", handleWatchlistUpdate);
    };
  }, [refreshWatchlist]);

  return (
    <WatchlistContext.Provider value={{ watchlist, setWatchlist, refreshWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWatchlist() {
  return useContext(WatchlistContext);
}
