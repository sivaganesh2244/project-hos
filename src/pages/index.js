


import Navbar from '@/components/Navbar';
import Link from 'next/link';
import patientsdata from '../api/patentsdata.json';

export default function Index() {
  return (
    <div>
        <div>
      <Navbar />
      </div>
      <h1 style={{textAlign:"center", fontSize:"5vh", color:"blue", fontFamily:"cursive"}}>Patient List</h1>
      

      {patientsdata.map((item) => (
        <div style={{margin:"20vh",display:"block",height:"30vh",width:"30vw",backgroundColor:"whitesmoke", padding:"4vh"}} key={item.id}>
          <h2>{item.name}</h2>
          <p>Age: {item.age}</p>
          <p>Condition: {item.condition}</p>

          {/* Link to dynamic route */}
          <Link style={{height:"30vh",width:"50vw",backgroundColor:"blue",color:"white",fontSize:"2vh",borderRadius:"10px",textDecoration:"none"}}  href={`/patients/${item.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
