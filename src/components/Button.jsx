"use client";

const Button  = () => {
  return (
    <button
    className="btn btn-ghost"
    onClick = {() => {
      alert("Button clicked")
    }}>
      Click me (client  event)
    </button>
    )};

export  default Button;
