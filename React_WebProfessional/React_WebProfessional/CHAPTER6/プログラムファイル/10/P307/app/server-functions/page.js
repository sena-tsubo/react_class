"use client";
import { handleClick } from "./actions";

const ServerFunctions = () => {
  return (
    <button type="button" onClick={handleClick}>
      click!!
    </button>
  );
};
export default ServerFunctions;
