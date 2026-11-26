import React from 'react'

const Footer = ({ handleSubmit, newItem, setNewItem, handleClearAll }) => {
  return (
    <div className="footer">
      <form onSubmit={handleSubmit}>
        <input 
          type="text"
          value={newItem}
          onChange={(e)=>setNewItem(e.target.value)}
          placeholder="Add new task..."
        />
        <button type="submit">Add</button>
        <button type="button" onClick={handleClearAll}>Clear</button>
      </form>
    </div>
  )
}

export default Footer