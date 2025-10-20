 //Render a task list
 //Create an array of task object
 const tasks = [{taskName: "Do laundry", completed: true},
      {taskName: "Finish homework", completed: false},
      {taskName: "Buy groceries", completed: true},
      {taskName: "Cook dinner", completed: false}
    ];

    //use map() to render each task above in a list with emojis
    const TasksList = () => {
        return ( 
         <ul className="task-list">
         {tasks.map((task, index) => {
        const statusEmoji = task.completed ? "✅" : "❌";


        //Add inline styling to change the text color of completed tasks to green.

            return (
              <li
              key={index}
              style={{color: task.completed ? "green" : "red"}} 
              >
              {statusEmoji} {task.taskName}
              </li>
            );
         })}
         </ul>
        
        );
    };

    export default TasksList;