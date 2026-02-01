import { useState } from "react";
import "./UserForm.css";

const UserForm = () => {
  const[form,setForm] = useState({
    name:"",
    email:"",
    id: "",
    password: "",
  });

  const[errors,setErrors] = useState({});
  const[showPassword,setShowPassword] = useState(false);
  const[submitData,setSubmitData] = useState(null);

  const handleChange = (e) => {
     setForm({...form,[e.target.name]:e.target.value});
  }
  const validate = () => {
    let newErrors = {};

    if(!form.name)newErrors.name = "Name is Required!!";
    if(!form.email)newErrors.email = "Email is Required!!";
    else if(!/\S+@\S+\.\S+/.test(form.email))
        newErrors.email = "Email must be valid..";

    if(!form.id)newErrors.id = "ID is required!!";
    if(!form.password)newErrors.password = "Password is Required!!";

    return newErrors;
  };

  const onHandleSubmit = (e) => {
      e.preventDefault();

      const validationErrors = validate();
      if(Object.keys(validationErrors).length > 0){
         setErrors(validationErrors);
         return;
      }

      setSubmitData(form);
      setErrors({});

      setForm({
        name:"",
        email:"",
        id:"",
        password:"",
      });
  };

  return (
    <div className='form-cont'>
     <h1 className="form-title">User Form</h1>
     <form className="form" onSubmit={onHandleSubmit}>
        <input type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Enter Name"
        required
        />

        <input type="email"
        name="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={handleChange}
        required
        />
       
        <input 
        name="id"
        placeholder="Enter ID"
        value={form.id}
        onChange={handleChange}
        required
        />
       
        <div className="password-box">
            <input 
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter Password"
              value={form.password}
              onChange={handleChange}
              className="password-input"
              required
             /> 
             <button onClick={() => setShowPassword(!showPassword)} className="show-btn">
              {showPassword ? "Show" : "Hide"}
            </button>
        </div>
       
        <button type="submit" className="submit-btn">Submit</button>
     </form>

     {submitData && (
        <div className="result">
          <h2>Submitted Data</h2>
          <p>Name: {submitData.name}</p>
          <p>Email: {submitData.email}</p>
          <p>ID: {submitData.id}</p>
          <p>Password: {submitData.password}</p>
        </div>
     )}
    </div>
  )
}

export default UserForm
