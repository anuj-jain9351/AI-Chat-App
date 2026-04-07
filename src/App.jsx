import React, { useState } from 'react'
import { MdDeleteOutline,MdMenu } from "react-icons/md";
import {BlinkBlur} from 'react-loading-indicators'
import {  API, URL } from './Api';
import ReactMarkdown from 'react-markdown'

const App = () => {

const [inpute,setInpute] = useState("")
const [history,setHistory] = useState([]);
const [sidebar,setSidebar] = useState(false);
const [loading,setLoading] = useState(false);

const answare = async ()=>{ 
  if (!inpute.trim()) return;

  const customPrompt = inpute;

const newQuestion = {role:"user", text:customPrompt}

setHistory((prev)=>[...prev,newQuestion]);
  setInpute("");
  setLoading(true)

  
  try{

    const response = await fetch(`${URL}?key=${API}`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({
        contents:[  
          {
            parts:[{text:customPrompt}]
          }
        ]
      })
    });

    const data = await response.json()
    console.log("Status Code:", response.status);
    console.log("Response Data:", data);
    if (response.status === 404) {
  setHistory("Error 404: API URL ya Model name galat hai")
  return;
}
    if(data.candidates && data.candidates[0].content.parts[0].text){
    const airesponse  = data.candidates[0].content.parts[0].text;
    setLoading(false)
    setHistory((prev)=>[...prev , {role:"bot",text:airesponse}])

  }

  }catch(error){
    console.log("Error",error)
    setHistory((prev)=>[...prev,{role:"bot",text:"something went wrong"}])
    setHistory("Something Is Wrong ")
  }
}

const deleteQuestion = (indexs)=>{
  const updateQuestion = history.filter((_,index)=>index !== indexs && index !== indexs + 1);
  setHistory(updateQuestion);
}



return (
    <div className='flex flex-col md:grid md:grid-cols-5 bg-[#131314] h-screen overflow-hidden'>

   {/* Meanu icon */}
      <div className='md:hidden flex justify-between items-center p-4 bg-gray-800 text-white'>
    <MdMenu size={30} onClick={() => setSidebar(true)} className="cursor-pointer" />
    <h1 className='h-10 mt-5   text-xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent'>MY AI ASSISTAND</h1>
    <div className='w-8'></div>
  </div>


      {/* Left Section UI */}

      <div className={`
    fixed inset-y-0 left-0 z-50 w-72 bg-gray-800 transform transition-transform duration-300
    ${sidebar ? "translate-x-0" : "-translate-x-full"} 
    md:relative md:translate-x-0 md:col-span-1 md:flex md:flex-col border-r border-gray-700
  `}>
   
       <div className='flex gap-2 mt-5 w-4/5 ml-5 bg-transparent text-2xl text-white'> Recent Search 
      
       </div> 
        <div className='text-white bg-transparent mt-5 ml-2   text-2xl flex flex-col gap-2  '>
         {history.filter(item=>item.role === "user")
         .map((item,index)=>(
          <div key={index} className='flex bg-transparent gap-2'>
          <h1 className='bg-transparent truncate w-4/5  gap-5' >{item.text}...        </h1>
         <div className='bg-transparent' onClick={()=>deleteQuestion(index)}>{<MdDeleteOutline className='rounded mt-2 bg-white text-black  hover:bg-red-500'  />}</div>
        </div>
         ))}
        </div>
      </div>



      {/* Right Section UI */}

      <div onClick={()=>setSidebar(false)} className='col-span-4 h-screen   flex flex-col justify-between items-center'>
        <header className='h-10 mt-5  md:text-xl font-extrabold md:bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent'>
          MY AI  ASSISTAND
          
        </header>

         {/* Answer Section*/}
           {loading && (
  <div className="flex flex-col gap-2 w-4/5    mb-4 animate-pulse">
  <BlinkBlur color="#32cd32" size="medium" text="" textColor="" />
  </div>
)}
        <div className='flex flex-col col-span-4 h-full pl-20 w-full overflow-y-scroll scrollbar-hide mx-20 items-center '>
          {history.map((chat,index)=>(
          <div key={index} className={`mb-4 flex flex-col mr-5 gap-4 p-3 bg-transparent rounded-xl w-4/5   ${chat.role === "user" ? " text-right bg-slate-600 w-fit  ml-auto   bg-transparent" : " text-left mr-auto"}   ${chat.role === "bot" ?"bg-bg-slate-400":""}`}>
             
<div className="prose prose-invert  prose-sm max-w-none   bg-transparent text-xl font-semibold">
               <ReactMarkdown>{chat.text}</ReactMarkdown>
</div>
        </div>          
))}
        </div>

        {/* inpute Section */}

        <div className='mb-9 w-full flex justify-center px-4'>
          <input 
          value={inpute}
          onChange={(e)=>setInpute(e.target.value)}
            type="text" 
            className='bg-gray-600 text-white rounded-l-3xl flex w-full max-w-2xl pl-5 placeholder-white focus:outline-none' 
            placeholder='Ask me anything' 
          />
          <button 
          onClick={answare}
            className='text-white rounded-r-3xl bg-pink-600 h-10 px-5'
          >
            Ask
          </button>
        </div>
      </div>      
    </div>
  )
}

export default App; 