import React, { useState } from 'react'

const App = () => {
  const [list, setList]=useState("")
  const [data,setData]=useState([])
  const AddList=()=>{
    if(list.length===0){
       alert("input field is required")
    }else{
      setData([
        ...data,list
      ])
    }
  }
  return (
    <div style={{
       height:"100vh",
      backgroundColor:"#DDDDDD"
    }}>
        <div style={
         {padding:48, margin:"0 auto", width:"50%", backgroundColor:"white", borderRadius:"20px"}
        }>
          <div style={{
            display:"flex",
            flexDirection:"column",
            alignItems:"center"
          }}>

            <h1>Dynamic list ( Using useState & Array) </h1>
            <div>
              <input 
                onChange={(e)=>setList(e.target.value)}  
                style={{
                border:'1px solid #ccc',
                padding:12,
                borderRadius:4,
                width:350
              }} 
              type="text" />

              <button 
                onClick={AddList}
                style={{
                border:'none',
                background:'darkorange',
                padding:13, 
                fontWeight:'bold',
                marginLeft:6,
                width: 110,
                borderRadius:6
              }}>Add</button>
            </div>
            <ul>
                {data.map((item, index)=>(
                  <li key={index}>{item}</li>
                ))}
            </ul>
          </div>

        </div>

    </div>
  )
}

export default App