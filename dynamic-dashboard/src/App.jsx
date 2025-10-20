import CurrentDate from "./components/CurrentDate";
import Greeting from "./components/Greeting";
import IsPremiumUser from "./components/ConditionalContent";
import TasksList from "./components/RenderTaskList";

    // Combine all into one main App
const App = () => {
  return (
    <div>
      <CurrentDate />
      <Greeting />
      <IsPremiumUser />
      <TasksList />
    </div>
  );
};


export default App;