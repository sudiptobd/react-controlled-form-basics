function UserData({ data }) {
    return (
        <div>
            <h3>Entered Data</h3>
            <p><b>Name:</b> {data.firstname} {data.lastname}</p>
            <p><b>Address:</b> {data.street}, {data.city}, {data.state} {data.zip}</p>
            <p><b>Email:</b> {data.email}</p>
            <p><b>Phone:</b> {data.phone}</p>
            <p><b>Eye Color:</b> {data.eyeColor}</p>
            <p><b>Hobbies:</b> {data.hobbies.join(", ")}</p>
        </div>
    );
}

export default UserData;
