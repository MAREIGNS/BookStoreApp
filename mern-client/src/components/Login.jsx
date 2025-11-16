import React from 'react';
import { Link } from 'react-router-dom';
import { useForm } from "react-hook-form";

function Login() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const onSubmit = (data) => {
    console.log(data);
    alert(data.Email);
    const modal = document.getElementById('my_modal_3');
    modal?.close();
  };

  console.log(watch("Email")); // Watch email field

  return (
    <>
        <div>
            <div className="flex flex-col items-center justify-center bg-gray-100">
      <button
        className="btn bg-black text-white mx-2"
        onClick={() => document.getElementById('my_modal_3')?.showModal()}
      >
        Login
      </button>

      <dialog id="my_modal_3" className="modal">
        <div className="modal-box w-96">
          {/* Close button */}
          <form method="dialog">
          <button
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            onClick={() => document.getElementById('my_modal_3')?.close()}
          >
            ✕
          </button>
</form>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-6">
            <h3 className="font-bold text-lg">Login</h3>

            <div className="flex flex-col">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your Email"
                {...register("Email", { required: "Email is required" })}
                className="input input-bordered"
              />
              {errors.Email && <span className="text-red-500">{errors.Email.message}</span>}
            </div>

            <div className="flex flex-col">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your Password"
                {...register("Password", { required: "Password is required" })}
                className="input input-bordered"
              />
              {errors.Password && <span className="text-red-500">{errors.Password.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary">Login</button>
            <p className="text-sm mt-2">
              Not Registered? <Link to="/signup" className="text-blue-500">Sign Up</Link>
            </p>
          </form>
        </div>
      </dialog>
    </div>
        </div>
    </>
  );
}

export default Login;





























// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useForm, SubmitHandler } from "react-hook-form";

// type Inputs = {
//   Email: string;
//   Password: string;
// };

// function Login() {
//   const { register, handleSubmit, watch, formState: { errors } } = useForm<Inputs>();
//   const onSubmit: SubmitHandler<Inputs> = (data) => {
//     console.log(data);
//     alert("Login Successful!");
//     // Close modal after submit
//     const modal = document.getElementById('my_modal_3') as HTMLDialogElement;
//     modal?.close();
//   };

//   console.log(watch("Email")); // Watch email field

//   return (
//     <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
//       <button
//         className="btn bg-black text-white mb-4"
//         onClick={() => (document.getElementById('my_modal_3') as HTMLDialogElement).showModal()}
//       >
//         Login
//       </button>

//       <dialog id="my_modal_3" className="modal">
//         <div className="modal-box w-96">
//           {/* Close button */}
//           <button
//             className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
//             onClick={() => (document.getElementById('my_modal_3') as HTMLDialogElement).close()}
//           >
//             ✕
//           </button>

//           <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-6">
//             <h3 className="font-bold text-lg">Login</h3>

//             <div className="flex flex-col">
//               <label>Email</label>
//               <input
//                 type="email"
//                 placeholder="Enter your Email"
//                 {...register("Email", { required: "Email is required" })}
//                 className="input input-bordered"
//               />
//               {errors.Email && <span className="text-red-500">{errors.Email.message}</span>}
//             </div>

//             <div className="flex flex-col">
//               <label>Password</label>
//               <input
//                 type="password"
//                 placeholder="Enter your Password"
//                 {...register("Password", { required: "Password is required" })}
//                 className="input input-bordered"
//               />
//               {errors.Password && <span className="text-red-500">{errors.Password.message}</span>}
//             </div>

//             <button type="submit" className="btn btn-primary">Login</button>
//             <p className="text-sm mt-2">
//               Not Registered? <Link to="/signup" className="text-blue-500">Sign Up</Link>
//             </p>
//           </form>
//         </div>
//       </dialog>
//     </div>
//   );
// }

// export default Login;
