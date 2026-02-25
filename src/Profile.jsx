import React from "react";
const Profile = (props) =>{
  console.log(props);
  
  return(
<>
<h1>Hello my name is{props.name} and my age is{props.age}</h1>
</>
  )
}
export default Profile;