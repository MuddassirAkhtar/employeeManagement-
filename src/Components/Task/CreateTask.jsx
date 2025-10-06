import React, { useState, useContext } from "react";
import { Authcontext } from "../Auth/AuthProvidert";

const CreateTask = () => {
    const [userData, setuserData] = useContext(Authcontext);
  

  const [Task, setTask] = useState("");
  const [Date, setDate] = useState("");
  const [Description, setDescription] = useState("");
  const [Category, setCategory] = useState("");
  const [userName, setuserName] = useState("");

      const [newTask, setNewTask] = useState({})


  const submitHandler = (e) => {
    e.preventDefault();

            setNewTask({ Task, Description, Date, Category, active: false, newTask: true, failed: false, completed: false })


   
const data = userData

        data.forEach(function (elem) {
            if (userName == elem.firstName) {
                elem.tasks.push(newTask)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
            }
        })
        setuserData(data)
        console.log(data);
    

    
    

    // Reset form fields
    setTask("");
    setDate("");
    setDescription("");
    setCategory("");
    setuserName("");
  };

  return (
    <div className="w-full h-full">
      <div className="h-[70vh] w-[90vw] bg-[#1C1C1C] block m-auto">
        <form onSubmit={submitHandler} className="h-full w-full flex">
          <div className="h-full w-1/2 py-2 px-10 flex flex-col justify-center gap-2">
            <div>
              <h3>Task Title</h3>
              <input
                onChange={(e) => setTask(e.target.value)}
                value={Task}
                className="outline-none p-2 w-[80%] border border-gray-600 rounded-xl mt-2"
                type="text"
                placeholder="Make a UI Design"
              />
            </div>
            <div>
              <h3>Date</h3>
              <input
                onChange={(e) => setDate(e.target.value)}
                value={Date}
                className="outline-none p-2 w-[80%] border border-gray-600 rounded-xl mt-2"
                type="date"
              />
            </div>
            <div>
              <h3>Assign to</h3>
              <input
                onChange={(e) => setuserName(e.target.value)}
                value={userName}
                className="outline-none p-2 w-[80%] border border-gray-600 rounded-xl mt-2"
                type="text"
                placeholder="Employee Name"
              />
            </div>
            <div>
              <h3>Category</h3>
              <input
                onChange={(e) => setCategory(e.target.value)}
                value={Category}
                className="outline-none p-2 w-[80%] border border-gray-600 rounded-xl mt-2"
                type="text"
                placeholder="Design, Dev, etc"
              />
            </div>
          </div>
          <div className="h-full w-1/2 flex flex-col justify-center gap-2 p-5">
            <div className="mt-18">
              <h3>Description</h3>
              <textarea
                onChange={(e) => setDescription(e.target.value)}
                value={Description}
                className="h-[30vh] w-full mt-2 outline-none border border-gray-600 mb-5"
              ></textarea>
            </div>
            <button className="block m-auto px-20 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
