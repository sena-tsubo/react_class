import { useState } from "react";

const DisplayValue = () => {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div>
      <input type="text" value={value} onChange={handleChange} />
      <p>入力された値: {value}</p>
    </div>
  );
};

export default DisplayValue;
