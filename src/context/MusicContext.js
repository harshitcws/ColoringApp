import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
  useCallback,
} from 'react';
import Sound from 'react-native-sound';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL } from '../services/api';


const MUSIC_CACHE_KEY    = 'music_list_cache';
const MUSIC_CACHE_TS_KEY = 'music_list_cache_ts';
const MUSIC_INDEX_KEY    = 'music_index';
// const CACHE_TTL_MS       = 30 * 60 * 1000; // 30 minutes

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const [isMusicEnabled, setIsMusicEnabled] = useState(true);
  const [musicList, setMusicList]           = useState([]);
console.log('MusicProvider rendered, musicList:', musicList);
  const soundRef       = useRef(null);
  const loadedRef      = useRef(false);
  const playingRef     = useRef(false);
  const currentIndexRef = useRef(null);
  const musicListRef   = useRef([]);  // always-fresh ref

  /* Keep ref in sync */
  useEffect(() => {
    musicListRef.current = musicList;
  }, [musicList]);

  /* ───────────── INIT ───────────── */
  useEffect(() => {
    Sound.setCategory('Playback', true);
    init();
    return () => releaseSound();
  }, []);

  const init = async () => {
    const list = await fetchMusicList();
    if (!list.length) return;

    const val     = await AsyncStorage.getItem('music');
    const enabled = val === null ? true : val === 'true';
    setIsMusicEnabled(enabled);

    if (enabled) initRandomSong(list, false);
  };

  /* ───────────── Fetch music list from API ───────────── */
  const fetchMusicList = async () => {
    try {
      // Try cache first
      const cacheTs  = await AsyncStorage.getItem(MUSIC_CACHE_TS_KEY);
      const cacheRaw = await AsyncStorage.getItem(MUSIC_CACHE_KEY);

      if (cacheTs && cacheRaw) {
        const age = Date.now() - parseInt(cacheTs, 10);
        // if (age < CACHE_TTL_MS) {
        //   const cached = JSON.parse(cacheRaw);
        //   setMusicList(cached);
        //   return cached;
        // }
      }

      // Fetch fresh
      const res  = await fetch(`${BASE_URL}/api/music`);
      const data = await res.json();
      const list = (data.music || []).map(m => ({
        id:    m._id,
        title: m.title,
        url:   `${BASE_URL}${m.url}`,
      }));

      setMusicList(list);

      // Save to cache
      await AsyncStorage.setItem(MUSIC_CACHE_KEY, JSON.stringify(list));
      await AsyncStorage.setItem(MUSIC_CACHE_TS_KEY, Date.now().toString());

      return list;
    } catch (err) {
      console.warn('🎵 Music fetch failed:', err.message);
      // Try stale cache on network failure
      try {
        const cacheRaw = await AsyncStorage.getItem(MUSIC_CACHE_KEY);
        if (cacheRaw) {
          const cached = JSON.parse(cacheRaw);
          setMusicList(cached);
          return cached;
        }
      } catch {}
      return [];
    }
  };

  /* ───────────── Release Sound ───────────── */
  const releaseSound = () => {
    if (soundRef.current) {
      soundRef.current.stop();
      soundRef.current.release();
      soundRef.current = null;
    }
    loadedRef.current  = false;
    playingRef.current = false;
  };

  /* ───────────── Get Random Index ───────────── */
  const getRandomIndex = (list, excludeIndex = null) => {
    if (!list.length) return null;
    let idx;
    do {
      idx = Math.floor(Math.random() * list.length);
    } while (list.length > 1 && idx === excludeIndex);
    return idx;
  };

  /* ───────────── Song End ───────────── */
  const onEnd = useCallback(async (success) => {
    playingRef.current = false;
    if (!success) return;

    const list = musicListRef.current;
    if (!list.length) return;

    const nextIndex = getRandomIndex(list, currentIndexRef.current);
    currentIndexRef.current = nextIndex;
    await AsyncStorage.setItem(MUSIC_INDEX_KEY, nextIndex.toString());
    loadAndPlay(list[nextIndex].url, true);
  }, []);

  /* ───────────── Load & play a URL ───────────── */
  const loadAndPlay = useCallback((url, autoPlay = false) => {
    releaseSound();
    if (!url) return;

    const s = new Sound(url, null, (err) => {
      if (err) {
        console.warn('🎵 Load failed:', err.message);
        return;
      }
      s.setNumberOfLoops(0);
      s.setVolume(1.0);
      soundRef.current  = s;
      loadedRef.current = true;

      if (autoPlay) {
        s.play(onEnd);
        playingRef.current = true;
      }
    });
  }, [onEnd]);

  /* ───────────── Init Random Song ───────────── */
  const initRandomSong = useCallback(async (list, autoPlay = false) => {
    if (!list || !list.length) return;

    releaseSound();
    const lastIndex  = await AsyncStorage.getItem(MUSIC_INDEX_KEY);
    const randomIndex = getRandomIndex(list, lastIndex ? parseInt(lastIndex, 10) : null);

    currentIndexRef.current = randomIndex;
    await AsyncStorage.setItem(MUSIC_INDEX_KEY, randomIndex.toString());
    loadAndPlay(list[randomIndex].url, autoPlay);
  }, [loadAndPlay]);

  /* ───────────── Play ───────────── */
//   const playMusic = useCallback(async () => {
//     const val     = await AsyncStorage.getItem('music');
//     const enabled = val === null ? true : val === 'true';
//     if (!enabled) return;

//     if (!loadedRef.current) {
//       // refresh list and start
//       const list = await fetchMusicList();
//       initRandomSong(list, true);
//       return;
//     }

//     if (soundRef.current && !playingRef.current) {
//       soundRef.current.play(onEnd);
//       playingRef.current = true;
//     }
//   }, [onEnd, initRandomSong]);
const playMusic = useCallback(async () => {
  const val     = await AsyncStorage.getItem('music');
  const enabled = val === null ? true : val === 'true';
  if (!enabled) return;

  const list = musicListRef.current.length
    ? musicListRef.current
    : await fetchMusicList();

  initRandomSong(list, true);
}, [initRandomSong]);
  /* ───────────── Stop ───────────── */
  const stopMusic = useCallback(() => {
    if (soundRef.current && playingRef.current) {
      soundRef.current.pause();
      playingRef.current = false;
    }
  }, []);

  /* ───────────── Toggle ───────────── */
  const toggleMusic = useCallback(async (value) => {
    setIsMusicEnabled(value);
    await AsyncStorage.setItem('music', value.toString());

    if (value) {
      const list = musicListRef.current.length
        ? musicListRef.current
        : await fetchMusicList();
      initRandomSong(list, true);
    } else {
      stopMusic();
    }
  }, [stopMusic, initRandomSong]);

  return (
    <MusicContext.Provider value={{ isMusicEnabled, playMusic, stopMusic, toggleMusic }}>
      {children}
    </MusicContext.Provider>
  );
}

export const useMusic = () => useContext(MusicContext);