export const removeDuplicates = (array: any[]) => {
  return [...new Set(array)];
};

export const chunkArray = (array: any[], chunkSize: number) => {
  const results = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    results.push(array.slice(i, i + chunkSize));
  }
  return results;
};