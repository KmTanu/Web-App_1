function Card(props){
  console.log(props);
  
  return (
    <>
    <h1>My name is {props.name}. My age is {props.age}</h1>
    </>
  )
}
export default Card;