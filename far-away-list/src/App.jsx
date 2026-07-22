import { useState } from "react";


function App() {
    const [items , setItems]=useState([])
     function handleAddItems(item){
    setItems(items=> [...items,item])

  }
  function handleDelete(id){
    setItems(items=>items.filter(item=>item.id!==id))
  }
   function handleToggleItem(id){
   setItems(items=>items.map(item=>item.id===id ? {...item,packed: !item.packed} : item))

}
  

  return (
    <div className="app">
  <Logo />
  <Form onAddItems={handleAddItems}/>
  <PackingList items={items} onDeleteitem={handleDelete}
  onToggleItems={handleToggleItem}/>
  <Stats />

  </div>
  )
}
function Logo(){
  return (
    <h1>🏝️Packpal</h1>
  )
}

function Form({onAddItems}){
  const [description , setdescription]= useState("")
  const [quantity , setquantity]=useState(1);
 


 
  function handleSubmit(e){
    e.preventDefault();
    if(!description)return;

    const newItem= {
      description , quantity , packed: false , id: Date.now()
    }
    console.log(newItem)
    onAddItems(newItem)
    setdescription('')
    setquantity(1)
    

  }
  
  return(
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your trip</h3>
      <select 
      value={quantity}
      onChange={(e)=>setquantity(Number(e.target.value))}>
        {Array.from({length: 20},(_,i)=>i+1).
        map(num=>(
          <option key={num}>{num}</option>))}
      </select>
      <input type="text"
       placeholder="Name" 
       value={description}
        onChange={(e)=>setdescription(e.target.value)}/>
      
      <button>Add</button>

    </form>
  )
}

function PackingList({items , onDeleteitem,onToggleItems}){
  const hilol=items;
  return (
    <div  className="list">

    
    <ul>
      {items.map(ip=>(
        <Item key={ip.id} ListObj={ip} onDeleteitem={onDeleteitem}
        onToggleItems={onToggleItems} />
         ))}
    </ul>
  </div>
  )
}
 

function Item({ListObj,onDeleteitem,onToggleItems}){
  return (
  <li>
    <input type="checkbox" checked={ListObj.packed} 
    onChange={()=>onToggleItems(ListObj.id)}/>
    <span style={ListObj.packed ? {textDecoration: "line-through"} : {}}>
      {ListObj.quantity} {ListObj.description}</span>
    <button onClick={()=>onDeleteitem(ListObj.id)}>❌</button>
    </li>
  )

}

function Stats(){
  return (
    <footer className="stats">
      
      </footer>
  )
}

export default App
