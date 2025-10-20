//dynamic greeting
const Greeting = () => {
    const userName = "Pui";  
    const hour = new Date().getHours();

  let greetingMessage;
  if (hour < 12) {
    greetingMessage = "Good morning";
  } else if (hour < 18) {
    greetingMessage = "Good afternoon";
  } else {
    greetingMessage = "Good evening";
  }

  return <h1>{greetingMessage}, {userName}!</h1>;
};

export default Greeting;