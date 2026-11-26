import React from 'react'

const Header = ({ title, profile }) => {
  return (
    <header style={{
      background: "linear-gradient(135deg, #2196F3, #21CBF3)",
      color: "#fff",
      padding: "16px 20px",
      borderRadius: "12px",
      marginBottom: "12px",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <div style={{display:"flex", alignItems:"center", justifyContent:"center", gap:"10px"}}>
        <img 
          src={profile ? profile.photo : "/catlogo.avif"} 
          alt="logo" 
          style={{width:"36px", height:"36px", borderRadius:"50%", objectFit:"cover", border:"2px solid #fff"}}
        />
        <h1 style={{margin:"0", fontSize:"20px", fontWeight:"800"}}>
          Todo | {title}
        </h1>
      </div>
      <p style={{margin:"10px 0 0", fontSize:"12px", fontStyle:"italic", opacity:"0.95", background:"rgba(255,255,255,0.2)", padding:"5px 10px", borderRadius:"20px", display:"inline-block"}}>
        "Set your tasks till you reach your dream!"
      </p>
    </header>
  )
}

export default Header