

const Card = (props) => {
  return (
    <div className='card'>
        <img src={props.img}></img>
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, unde quidem numquam deleniti odio laborum sapiente, impedit officia repellat cupiditate temporibus tenetur magnam saepe consectetur at maxime repellendus excepturi explicabo.</p>
    <button>view profile</button>
    </div>
  )
}

export default Card
