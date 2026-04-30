import React from 'react'


const Greetings = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};

function Abc() {
  return (
    <div>
      <Greetings name="demo" />
    </div>
  );
}




export default Abc;
