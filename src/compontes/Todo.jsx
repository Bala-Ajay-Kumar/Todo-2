import React,{useState} from 'react'

const Todo = () => {

const[Title,setTitle]=useState("")
const[description, setdescription]= useState("")
const[text,settext]=useState([])

const onHandle =()=>{
if(Title !== "" && description !== ""){
 const newupdated ={
    Title:Title,
    description:description 


 }

settext([...text,newupdated])
setTitle("")
setdescription("")


}

}


const  click=(id)=>{
  const newupdated = text.filter((_,index)=>index !== id)
 settext(newupdated)
}


  return (
    <div className="todo-container">
       <div className="todo">
        <h1>Todo-List</h1>
       </div>
       <div className="todo-input">
        <input type="text" placeholder='title' value={Title}   onChange={(e)=>setTitle (e.target.value)} />
        <input type="text" placeholder="descrion" value={description} onChange={(e)=>setdescription(e.target.value)}/>
        <button onClick={onHandle}>ADD</button>
       </div>

        <div className="todo-list">
  <table border="1" cellPadding="10">
    <thead>
      <tr>
        <th>S.I.NO</th>
        <th>Title</th>
        <th>Description</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {text.map((item, index) => (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{item.Title}</td>
          <td>{item.description}</td>
          <td><button onClick={()=> click(index)}>Delete</button></td>
        </tr>
      ))}
    </tbody>
  </table>
</div>


    </div>
  )
}

export default Todo 
