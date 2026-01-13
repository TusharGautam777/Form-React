import React from 'react';

function App() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");

  return (
    <div className="flex justify-center items-center bg-black min-h-screen">
      <div className="h-[60vh] w-[40%] bg-cyan-300 mx-auto my-20 text-center p-10 rounded-3xl shadow-lg shadow-cyan-500/50">
        <h1 className=" mb-10 text-3xl text-black">Form Area</h1>
        <hr />

        <input
          type="text"
          className="mt-10 p-1 text-center mx-auto border border-black rounded-l-full rounded-r-full"
          placeholder="Enter your name:"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />

        <input
          type="email"
          className="mt-10 p-1 text-center mx-auto border border-black rounded-l-full rounded-r-full"
          placeholder="Enter your email:"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <button
          className="mt-10 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 rounded-l-full rounded-r-full"
          onClick={() => {
            alert("Name: " + name + " / Email :" + email);
          }}
        >
          Submit
        </button>
        <hr className='mt-10'/>
      </div>
    </div>
  );
}

export default App;
