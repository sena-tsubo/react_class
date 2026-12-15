"use server";

let count = 0;
export const incrementCount = async () => {
  count++;
  return count;
};
