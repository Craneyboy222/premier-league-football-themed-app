export const capitalizeFirstLetter = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const truncateString = (string: string, length: number) => {
  if (string.length > length) {
    return string.substring(0, length) + '...';
  }
  return string;
};