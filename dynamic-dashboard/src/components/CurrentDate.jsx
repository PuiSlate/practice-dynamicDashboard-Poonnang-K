//Add date display 
const CurrentDate = () => {
  const today = new Date().toLocaleDateString();
  return <p>{today}</p>;
};

export default CurrentDate;