import React, { useReducer, useState } from 'react'

const initialState={
    title:'Todo maker',
    todoList:[]
}

//state refers initial initialstate

//action refers the action(may be add, delete that comnd) done by the user

function todoReducer(state,action){

    switch(action.type){
        case 'Add':
            console.log('action',action);

            return {
                ...state,
                todoList:[...state.todoList,action.payload]
            }
        
        case 'Delete':
            //payload->id
                 console.log('action',action);

      let filteredresult=state.todoList.filter((todo)=>todo.id!=action.payload)

          console.log(filteredresult);
        // todoList:[...filteredresult]
           

        
           return {
            ...state,
            todoList:filteredresult
           }
     
        case 'toggleComplete':
            
        



        default:
            console.log('this iis default case');
            
            console.log(state);
            

    }
}

const Todo = () => {
    const [task,setTask]=useState('')

    const [state,dispatch]=useReducer(todoReducer,initialState)


  return (
    <div>

        <input type='text' onChange={(e)=>setTask(e.target.value)} value={task} />
       {/* dicpatch({action}) */}
       
        <button onClick={
            ()=>{
                dispatch({
                type:'Add',
                payload:{
                    id:Date.now(),
                    title:task,
                    isCompleted:false

                }

            })

            setTask('')
            }
            
            }>Add</button>
{/* 
{
   state.title&& <p>{state.title}</p>
} */}

            {

                state.todoList.map((todo)=><li key={todo.id}>

                    <input type='checkbox' checked={todo.isCompleted}></input>
                    {todo.title}  

                    <button onClick={()=>
                        dispatch(
                            {
                                type:'Delete',
                                payload:todo.id
                            }
                        )
                    }>X</button>

                </li>)
            }
      
    </div>
  )
}

export default Todo

