import React, { useEffect, useState } from 'react';

const Apitask = () => {
  const [alldata, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/')
      .then(response => response.json())
      .then((data) => setData(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div>
      <h2>List</h2>
      <ul>
        {alldata.map((user) => (
          <li key={user.id}>
            {user.title} - {user.completed ?  "done" : "pending"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Apitask;