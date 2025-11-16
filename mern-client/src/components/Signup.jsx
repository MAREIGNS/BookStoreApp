import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";


function SignUpForm() {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
      const onSubmit = (data) => {
        console.log(data);
        alert(data.Email);
        const modal = document.getElementById('my_modal_3');
        modal?.close();
      };
    
      console.log(watch("Email")); // Watch email field
    
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      {/* Always open modal for demo */}
      <div className="modal modal-open">
        <div className="modal-box w-96">
          <h3 className="font-bold text-lg mb-4">Sign Up</h3>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} >
            <div className="flex flex-col">
              <label>Name</label>
              <input
                type="text"
                placeholder="Enter your Name"
                className=" outline-none"
                {...register("Name", { required: "Name is required" })}
              />{errors.Name && <span className="text-red-500">{errors.Name.message}</span>}
            </div>
            <div className="flex flex-col">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className=" outline-none"
                {...register("Email", { required: "Email is required" })}
              />{errors.Email && <span className="text-red-500">{errors.Email.message}</span>}
            </div>

            <div className="flex flex-col">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="  outline-none"
                {...register("Password", { required: "Password is required" })}
              />{errors.Password && <span className="text-red-500">{errors.Password.message}</span>}
            </div>

            <button className="btn bg-pink-400 text-white mt-2" type="submit">Sign Up</button>
          </form>

          <p className="mt-4 text-sm">
            Already registered? <Link to="/" className="text-blue-500">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUpForm;
