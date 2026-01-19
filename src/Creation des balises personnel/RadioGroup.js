import React, { useState } from 'react'

function RadioGroup({radios,name}) {

    const [checked, setChecked] = useState(true);
    function handleChange(e) {
        if(checked){
            setChecked(false);

        }
    }
  return (
    // <div>
    // {
    //     radios.map((radio, index) => (
    //         <label key={index+1} >
    //             {radio.text}
    //             <input
    //                 type="radio"
    //                 name={name}
    //                 value={radio.value}/>
    //         </label>
    //         ))
    // }</div>
    <div>
    {
        radios.map((radio, index) => (
            <label key={index} >
                {radio.text}
                <input
                    type="radio"
                    name={name}
                    value={radio.value}
                    checked={checked}
                    onChange={handleChange}/>
            </label>
            ))
    }</div>
  )
}

export default RadioGroup