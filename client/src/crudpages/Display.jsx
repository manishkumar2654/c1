import { useState, useEffect } from "react";
import BackendUrl from "../Backendurl/BackendUrl";
import axios from "axios";
import Table from 'react-bootstrap/Table';
import { useNavigate } from 'react-router-dom';

const Display = () => {
    const [mydata, setMydata] = useState([]);
    const navigate = useNavigate();



    const loadData = async() => {
        let api = `${BackendUrl}students/display`
        const response = await axios.get(api);
        console.log(response.data);
        setMydata(response.data);
        

    }

    useEffect(()=>{
        loadData()
    },[])

   const hello = (id) => {
      navigate(`/edit/${id}`);
   }
    const deldata = async(mani) => {
          let api = `${BackendUrl}students/deletdata/?myidfordel=${mani}`
          const response = await axios.delete(api);
          console.log(response.data);
          loadData();
    }

    const ans = mydata.map((item,idx)=>{
        return (
       <  >
       <tr >
        <td>{item.name}</td>
        <td>{item.rollno}</td>
        <td>{item.city}</td>
        <td>{item.fess}</td>
        <td onClick={()=>{hello(item._id)}}>Edit</td>
        <td onClick={()=>{deldata(item._id)}}>Delete</td>
       </tr>
       
       </>
        )
    })

  return (
   <>
 
   <Table striped bordered hover size="sm">
      <thead>
        <tr >
          <th>#</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Username</th>
        </tr>
      </thead>
      <tbody>
       
       {ans}
       
      </tbody>
    </Table>
   
   
   </>
  );
};

export default Display;