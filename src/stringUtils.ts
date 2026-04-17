export const capitalize = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const reverse = (text: string): string => {
  return text.split("").reverse().join("");
};