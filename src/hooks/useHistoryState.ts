import { useCallback, useState } from 'react';

interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

const MAX_HISTORY = 40;

export function useHistoryState<T>(initialValue: T | (() => T)) {
  const [state, setState] = useState<HistoryState<T>>(() => ({
    past: [],
    present:
      typeof initialValue === 'function'
        ? (initialValue as () => T)()
        : initialValue,
    future: [],
  }));

  const set = useCallback((nextOrUpdater: T | ((prev: T) => T), recordHistory = true) => {
    setState((curr) => {
      const next =
        typeof nextOrUpdater === 'function'
          ? (nextOrUpdater as (prev: T) => T)(curr.present)
          : nextOrUpdater;

      if (Object.is(next, curr.present)) return curr;
      if (!recordHistory) {
        return { ...curr, present: next };
      }

      const nextPast = [...curr.past, curr.present];
      if (nextPast.length > MAX_HISTORY) {
        nextPast.shift();
      }
      return {
        past: nextPast,
        present: next,
        future: [],
      };
    });
  }, []);

  const undo = useCallback(() => {
    setState((curr) => {
      if (curr.past.length === 0) return curr;
      const previous = curr.past[curr.past.length - 1];
      return {
        past: curr.past.slice(0, -1),
        present: previous,
        future: [curr.present, ...curr.future].slice(0, MAX_HISTORY),
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((curr) => {
      if (curr.future.length === 0) return curr;
      const next = curr.future[0];
      return {
        past: [...curr.past, curr.present].slice(-MAX_HISTORY),
        present: next,
        future: curr.future.slice(1),
      };
    });
  }, []);

  const replace = useCallback((value: T) => {
    setState({ past: [], present: value, future: [] });
  }, []);

  return {
    value: state.present,
    set,
    undo,
    redo,
    replace,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
  };
}
