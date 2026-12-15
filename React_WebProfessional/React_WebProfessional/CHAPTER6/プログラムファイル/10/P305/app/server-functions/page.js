const ServerFunctions = () => {
  const handleClick = () => {
    console.log("クリックされました");
  };
  return (
    <button type="button" onClick={handleClick}>
      click!!
    </button>
  );
};
export default ServerFunctions;
