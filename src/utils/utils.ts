export const filterArrayBySearch = <T>(
  items: T[],
  searchValue: string,
  keys: (keyof T)[]
): T[] => {
  if (!searchValue.trim()) return items;

  const lowercaseTerm = searchValue.toLowerCase();

  return items.filter((item) =>
    keys.some((key) => {
      const value = item[key];
      return (
        typeof value === "string" &&
        value.toLocaleLowerCase().includes(lowercaseTerm)
      );
    })
  );
};

export const filterArrayByStatus = <T>(
  items: T[],
  filterValue: string,
  filterColumn: keyof T
): T[] => {
  if (!filterValue.trim()) return items;

  return items.filter(
    (item) =>
      typeof item[filterColumn] === "string" &&
      item[filterColumn] === filterValue
  );
};

export const debounce = <T extends (...args: any[]) => void>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(args);
    }, delay);
  };
};
