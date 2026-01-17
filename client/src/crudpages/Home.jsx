import { useState } from "react";
import BackendUrl from "../Backendurl/BackendUrl";
import axios from "axios";

const Home = () => {
  const [alltextdata, setAlltextdata] = useState({});

  const allinputs = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setAlltextdata((val) => ({ ...val, [name]: value }));
    console.log(alltextdata);
  };


  const hitapi =async (e) => {
      e.preventDefault();
      const api = `${BackendUrl}students/ssave`
      const response = await axios.post(api, alltextdata);
      alert("data save");
    
  }


  return (
    <div>
      <h2>Create</h2>

     <form >
       <input
        type="text"
        placeholder="enter name"
        name="name"
        onChange={allinputs}
      />

      <input
        type="text"
        placeholder="enter rollno"
        name="rollno"
        onChange={allinputs}
      />
      <input
        type="text"
        placeholder="enter city"
        name="city"
        onChange={allinputs}
      />
      <input
        type="text"
        placeholder="enter fees"
        name="fees"
        onChange={allinputs}
      />

      <button onClick={hitapi}>click me</button>



     </form>


    </div>
  );
};

export default Home;
