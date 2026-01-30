import React from 'react'

const Employee = (props) => {
  return (
    <p>
      <span style={{ color: "red" }}>Salary:</span> {props.salary} -{" "}
      <span style={{ color: "red" }}>Position:</span> {props.position} -{" "}
      <span style={{ color: "red" }}>Company:</span> {props.company}
    </p>
  )
}

export default Employee