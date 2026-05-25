import { useState } from "react";

function UserForm({ onSubmit }) {
    const [form, setForm] = useState({
        firstname: "",
        lastname: "",
        street: "",
        city: "",
        zip: "",
        state: "",
        email: "",
        phone: "",
        eyeColor: "",
        hobbies: []
    });

    const hobbiesList = ["Sports", "Music", "Reading", "Travel"];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleHobbyChange = (e) => {
        const { value, checked } = e.target;
        setForm({
            ...form,
            hobbies: checked
                ? [...form.hobbies, value]
                : form.hobbies.filter(h => h !== value)
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="firstname" placeholder="First Name" onChange={handleChange} /><br />
            <input name="lastname" placeholder="Last Name" onChange={handleChange} /><br />
            <input name="street" placeholder="Street" onChange={handleChange} /><br />
            <input name="city" placeholder="City" onChange={handleChange} /><br />
            <input name="zip" placeholder="Zip" onChange={handleChange} /><br />

            <select name="state" onChange={handleChange}>
                <option value="">Select State</option>
                <option value="IA">Iowa</option>
                <option value="CA">California</option>
                <option value="TX">Texas</option>
            </select><br />

            <input name="email" placeholder="Email" onChange={handleChange} /><br />
            <input name="phone" placeholder="Phone" onChange={handleChange} /><br />

            <p>Eye Color:</p>
            {["Blue", "Brown", "Green"].map(color => (
                <label key={color}>
                    <input
                        type="radio"
                        name="eyeColor"
                        value={color}
                        onChange={handleChange}
                    />
                    {color}
                </label>
            ))}

            <p>Hobbies:</p>
            {hobbiesList.map(hobby => (
                <label key={hobby}>
                    <input
                        type="checkbox"
                        value={hobby}
                        onChange={handleHobbyChange}
                    />
                    {hobby}
                </label>
            ))}

            <br /><br />
            <button type="submit">Submit</button>
        </form>
    );
}

export default UserForm;
