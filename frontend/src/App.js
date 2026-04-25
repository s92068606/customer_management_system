import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [nic, setNic] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    axios.get("http://localhost:8080/api/customers")
      .then(res => setCustomers(res.data));
  };

  const save = () => {
    axios.post("http://localhost:8080/api/customers", {
      name,
      nic,
      dob: "2000-01-01"
    }).then(load);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Customer System</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="NIC" onChange={e => setNic(e.target.value)} />

      <button onClick={save}>Save</button>

      <ul>
        {customers.map(c => (
          <li key={c.id}>{c.name} - {c.nic}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;