import React, { useState } from 'react'
import { FaTrash, FaEdit, FaSave } from "react-icons/fa";

const Main = ({items, handlecheck, handleDelete, handleEdit}) => {
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState("")

  const startEdit = (item) => {
    setEditId(item.id)
    setEditText(item.desc)
  }

  const saveEdit = (id) => {
    if(!editText.trim()) return;
    handleEdit(id, editText)
    setEditId(null)
    setEditText("")
  }

  return (
    <>
      {
        (items.length===0) ? <p>List is Empty</p> :
        <ul style={{padding:0, listStyle:"none", width:"100%", maxWidth:"500px", margin:"0 auto"}}>
          {
            items.map((item)=>(
              <li key={item.id} style={{
                display:"flex", 
                gap:"12px", 
                alignItems:"center", 
                margin:"10px 0",
                background: "#fff",
                padding: "10px 14px",
                borderRadius: "8px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                width: "100%",
                boxSizing: "border-box"
              }}>
                <input type="checkbox" checked={item.checked} onChange={()=>handlecheck(item.id)} style={{width:"18px", height:"18px"}} />
                
                {editId === item.id ? (
                  <>
                    <input 
                      value={editText} 
                      onChange={(e)=>setEditText(e.target.value)}
                      autoFocus
                      onKeyDown={(e)=> e.key === 'Enter' && saveEdit(item.id)}
                      placeholder="Edit task..."
                      style={{
                        flex: 1,
                        padding: "8px 12px",
                        fontSize: "15px",
                        borderRadius: "6px",
                        border: "2px solid #2196F3",
                        outline: "none",
                        minWidth: "0"
                      }}
                    />
                    <FaSave role='button' onClick={()=>saveEdit(item.id)} title="Save" style={{color:"#fff", background:"#4CAF50", padding:"6px", borderRadius:"4px", cursor:"pointer", fontSize:"20px", minWidth:"20px"}} />
                  </>
                ) : (
                  <>
                    <label style={{
                      flex: 1, 
                      textAlign:"left",
                      fontSize:"15px",
                      wordBreak:"break-word",
                      ...(item.checked ? {textDecoration:"line-through", color:"#888"} : {})
                    }}>{item.desc}</label>
                    <FaEdit role='button' onClick={()=>startEdit(item)} title="Edit" style={{cursor:"pointer", color:"#2196F3", fontSize:"18px", minWidth:"18px"}} />
                  </>
                )}

                <FaTrash role='button' onClick={()=>handleDelete(item.id)} title="Delete" style={{cursor:"pointer", color:"#f44336", fontSize:"18px", minWidth:"18px"}} />
              </li>
            ))
          }
        </ul>
      }
    </>
  )
}
export default Main