import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])

  const submitHandler = (e)=> {
    e.preventDefault()

    const CopyTask = [...task];
    CopyTask.push({title,details})
    settask(CopyTask)

    settitle('')
    setdetails('')
  }

  const deleteNote = (idx) => {
    const CopyTask = [...task];
    CopyTask.splice(idx,1)
    settask(CopyTask)
  }


  return (
    <div className='h-screen lg:flex bg-[#111] text-white'>
      <form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-col lg:w-1/2 gap-4 p-10 items-start'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
        <input className='px-5 py-2 w-full border-2 rounded outline-none' type="text" placeholder='Enter Notes Heading' value={title} onChange={(e)=> {
          settitle(e.target.value)
        }}/>
        <input className='px-5 py-2 h-20 border-2 rounded w-full outline-none' type="text" placeholder='Write Details' value={details} onChange={(e)=> {
          setdetails(e.target.value)
        }}/>
        <button className='bg-white text-black px-5 py-2 rounded cursor-pointer w-full'>Add Notes</button>
      </form>
      <div className='lg:w-1/2 p-10 h-[90vh]'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 overflow-auto h-[90%]'>
          {task.map(function(elem,idx){
            return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl pt-9 pb-5 px-4  text-black bg-[url("https://imgs.search.brave.com/8Wit9w-9jlxV_FRsbLhIcpXpM6V_fnPjm1rr9LZRzQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDkv/MzEzLzYyOS9zbWFs/bC90b3JuLXBhcGVy/LWNsaXAtYXJ0LWZy/ZWUtcG5nLnBuZw")] bg-center'>
              <div>
              <h3 className='leading-tight text-xl font-bold '>{elem.title}</h3>
              <p>{elem.details}</p>
              </div>
              <button onClick={()=>{deleteNote(idx)}} className='w-full bg-red-500 py-1 text-xs rounded font-bold text-white cursor-pointer active:scale-95'>Delete </button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App