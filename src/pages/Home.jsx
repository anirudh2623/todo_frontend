import axios from 'axios';
import React, {useContext, useEffect, useState } from 'react'
import {context, server } from '../main';
import toast from 'react-hot-toast';
import TodoItem from '../components/TodoItem';
import { Navigate } from 'react-router-dom';

const Home = () => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const {isAuthenticated} = useContext(context);

  const updateHandler = async(id)=>{

    try {
      const {data} = await axios.put(`${server}/task/${id}`,{}, {
        withCredentials : true
      })
      
      toast.success(data.message)
      setRefresh(prev=>!prev);

    } catch (error) {
      toast.error(error.response.data.message);
    }
  }

  const deleteHandler = async(id)=>{
    try {
      const {data} = await axios.delete(`${server}/task/${id}`, {
        withCredentials : true
      });
      toast.success(data.message);
      setRefresh(prev=>!prev);

    } catch (error) {
      toast.error(error.response.data.message);
    }
  }

  const submitHandler = async(e)=>{
    e.preventDefault();
    try {
      setLoading(true);
      const {data} = await axios.post(`${server}/task/new`, {
        title,
        description
      }, 
        {
        withCredentials : true,
        headers : {
          'Content-Type' : 'application/json',
        }
      }
    );

    setTitle("")
    setDescription("")
    toast.success(data.message);
    setLoading(false);
    setRefresh(prev=>!prev)
      
    } catch (error) {
      toast.error(error.response.data.message);
      setLoading(false);
    }
  }

  useEffect(()=>{
    axios.get(`${server}/task/my`, {
      withCredentials : true
    }).then(res=>{
      setTask(res.data.tasks);
    }).catch(err =>{
      toast.error(err.response.data.message);
    })
  },[refresh])


  if(!isAuthenticated) return <Navigate to={'/login'}/>

  return (
    <div className='container'>

      <div className='login'>
      <section>
        <form onSubmit={submitHandler}>
            <input type="text" 
                placeholder='Title'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                />

              <input type="text" 
                placeholder='Description'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                />
            
            <button type='submit' disabled={loading}>Add Task</button>
        </form>
      </section>
    </div>  

      <section className="todosContainer">
        {
          task.map((i)=>(
            <TodoItem 
            key={i._id}
            id={i._id}
            title={i.title} 
            description={i.description}
            isCompleted={i.isCompleted}
            updateHandler = {updateHandler}
            deleteHandler = {deleteHandler}
            />
          ))
        }
      </section>
    </div>
  )
}

export default Home
