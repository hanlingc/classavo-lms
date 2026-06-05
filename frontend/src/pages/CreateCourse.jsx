import { useState } from 'react';
import api from "../api/axios";

function CreateCourse(){
  const[title,setTitle]=useState("");
  const[description,setDescription]=useState("");

  const createCourse = async() =>{
    await api.post("/instructor/courses/",{
      title,
      description,
    });
    alert("Course created successfully!");
  };

  return(
    <div className='p-6'>
      <h1>Create Course</h1>
      
      <input
        placeholder="Course Title"
        onChange={(e) => setTitle(e.target.value)}
        />

      <textarea
        placeholder="Course Description"
        onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={createCourse}>Create</button>
    </div>
  );
  
  
  }

export default CreateCourse;