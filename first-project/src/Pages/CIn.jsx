import React from 'react'
import { useLocation } from 'react-router-dom'

const CIn = () => {
    const location=useLocation();
    const item=location.state;
  return (
    <div>

      
        <h3>
            {item.title}
        </h3>
              <h3>
            {item.description}
        </h3>
       <h3>
            {item.price}
        </h3>
    </div>
  )
}

export default CIn
