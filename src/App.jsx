

import Card from "./Card";

function App(){
  return (  
  <>
  <h1>Hello React.....!</h1> 
  <h1>Hello JavaScript</h1>

  <Card name="Tanu" age="22"></Card> 
  <Card name="Vikas" age="21"></Card> 
  <Card name="Nisha" age="23"></Card> 
  <Card name="Vimal" age="25"></Card> 
  

  </>
  )
};


//-------------------------->



const App = () =>{
  return <h1>hello</h1>
};
// -------------------------->


const App = ()=>{
  return React.createElement("h1", null, "Hello, react...")
};
// ------------------------->

const App = () => {
return React.createElement(
"h1",
{ className: "heading" },
"Hello, react..."
);
};

// ------------------------------>

const App = () =>{
  console.log(React.createElement("h1",null," hello,react..."));
  
  return React.createElement("h1", null, "hello, react...");
};

// -------------------------->

const App = () =>{
  console.log(React.createElement("h1", null, "hello, react..."));
  return React.createElement("h1", null, "hello, react...");
  
};


// -------------------->
// Array of elements with keys

export const App = () =>{
  return [
    <h1 key="heaeding">Hello from React</h1>,
    <p key="para">This is a paragraph insidee an array</p>,
    <button key="btn">Click me</button>
  ];
};
// ---------------------->

const App = () =>{
  return [
    <React.Fragment>
      <h1>hello react!!</h1>
      <h2>hello.</h2>
    </React.Fragment>
  ]
}

// ------------------->

import { Fragment } from "react";
import Profile from "./Profile";
const App = () =>{
  let obj={
    neme:"nisha",
    age: 25
  }
  return [
    <>
    <Profile name="Tanu" and age="22"></Profile>
    <Profile/>
      <h1>hello react!!</h1>
      <h2>hello.</h2>
    </>
  ]
}

export  default App;