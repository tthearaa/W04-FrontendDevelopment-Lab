import React, {useState} from 'react'

const App = () => {

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleChange = (e) => {
    if(e.target.name == "title"){
      setTitle(e.target.value)
    }
    else{
      set
      setDesc(e.target.value)
      
    }
  }

  return (
    <form action="">
      <input type="text" name='title' placeholder='Title' onChange={handleChange} />
      <input type="text" name='desc' placeholder='Description' onChange={handleChange}/>
      <p>Rreview: {title} - {desc}</p>
    </form>
  )
}

export default App