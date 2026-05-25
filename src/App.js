import { useState } from "react";
import UserForm from "./UserForm";
import UserData from "./UserData";

function App() {
  const [userData, setUserData] = useState(null);

  return (
      <div style={{ width: "600px", margin: "20px auto" }}>
        <h2>User Registration Form</h2>

        <UserForm onSubmit={setUserData} />

        <hr />

        {userData && <UserData data={userData} />}
      </div>
  );
}

export default App;
