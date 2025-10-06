import React from "react";
import NewTask from "../Task/newtask";
import FailedTask from "../Task/FailedTask";
import CompletedTask from "../Task/CompletedTask";


const EmployeeTasklist = ({data}) => {
  return (
    <div
      id="scrooler"
      className="h-[50vh] w-screen  flex items-center gap-5 overflow-x-auto  px-5 py-10 "
    >
      {data.tasks.map( (elem, idx)=>{
        
       if(elem.active){
        return <NewTask key={idx} data={elem} />
       } if(elem.completed){
       return <CompletedTask  key={idx} data={elem} />
       } if(elem.failed){
       return <FailedTask  key={idx} data={elem} />
       }
          
      })}
     
    </div>
  );
};

export default EmployeeTasklist;
