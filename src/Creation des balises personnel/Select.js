import React from 'react'

function Select({options,defaultValue}) {
  return (
    <select>{
      options.map((opt, index) => (
        <option
            selected={index == defaultValue ? true : false}
        key={index+1} >{opt}</option>
      ))
    }   
    </select>
  )
}

export default Select