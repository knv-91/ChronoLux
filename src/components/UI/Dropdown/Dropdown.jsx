import { useState } from "react";
import "./dropdown.css";

export default function Dropdown({ label, options, onSelect }){

  const [open,setOpen] = useState(false);

  return(

    <div className="dropdown">

      <button 
        className="dropdown-btn"
        onClick={()=>setOpen(!open)}
      >
        {label}
      </button>

      {open && (

        <div className="dropdown-menu">

          {options.map((item,i)=>(
            <div
              key={i}
              className="dropdown-item"
              onClick={()=>{
                onSelect(item)
                setOpen(false)
              }}
            >
              {item}
            </div>
          ))}

        </div>

      )}

    </div>

  );
}