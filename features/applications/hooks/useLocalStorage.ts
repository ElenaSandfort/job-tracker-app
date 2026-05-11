export function useLocalStorage<T>(initialValue: T) {
  return [initialValue] as const;
}
