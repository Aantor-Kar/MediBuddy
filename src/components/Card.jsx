import React from 'react'
import "./Card.css"
const Card = (props) => {
  return (
    <div className="card1" style={{ backgroundColor: props.bg }}>
      <div className="top">
        <img src={props.image} alt="" />
        <a href={props.link} className='title'>{props.title}</a>
      </div>
      <p className='content'>{props.content}</p>
    </div>
  )
}

export default Card
