import React from 'react'
import styled from "styled-components";

//     const Button = styled.button`
//   background-color: pink;
//   color: white;
//   padding: 10px 20px;
//   border: none;
//   border-radius: 5px;
// `;

    const Button = styled.button`
    background-color:${props => props.primary ? "palevioletred" : "pink"};
    border: none;
    color: white;
    padding: 15px 32px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 16px;
    margin: 4px 2px;
    cursor: pointer;
    border-radius: 12px;
    &:hover {
      background-color: ${props => props.primary ? "pink" : "palevioletred"};
    }
    &:after {
        content: " !";
    }
    `;

  


export default Button