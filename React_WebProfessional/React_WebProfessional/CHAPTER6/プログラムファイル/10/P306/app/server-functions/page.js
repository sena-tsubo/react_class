const ServerFunctions = () => {
  const handleClick = async () => {
    "use server";
    console.log("クリックされました");
  };
  return (
    <button type="button" onClick={handleClick}>
      click!!
    </button>
  );
};
export default ServerFunctions;
