import React, { useState } from "react";
import Login from "./Login";

function Navbar() {
    const [theme, setTheme] = useState("light");
    const toggleTheme = () => {
        const next = theme === "light" ? "dark" : "light";
        setTheme(next);
        document.documentElement.setAttribute("data-theme", next);
    };
    return (
        <>
            <div className='container max-w-screen-2xl md:px-20 p-4 mx-auto fixed top-0 left-0 right-0 z-1'>
                <div className="navbar bg-base-100 shadow-sm space-x-3">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><a href="/">Home</a></li>
                                <li><a href="Courses">Course</a></li>
                                <li><a>Contact</a></li>
                                <li><a>About</a></li>
                            </ul>
                        </div>
                        <a className="btn btn-ghost text-2xl font-bold">Bookstore</a>
                    </div>
                    <div className="navbar-end">
                        <div className="navbar-center hidden lg:flex">
                            <ul className="menu menu-horizontal px-1">
                                <li><a href="/">Home</a></li>
                                <li><a href="Courses">Course</a></li>
                                <li><a>Contact</a></li>
                                <li><a>About</a></li>

                            </ul>
                        </div>
                        <div className='hidden md:block'><input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
                        </div>
                        <div className="navbar-start">
                            <a  onClick={()=>document.getElementById('my_modal_3').showModal()}> <Login /></a>
                        </div>
                        <div className='hidden md:block'>
                            {<button onClick={toggleTheme} className="btn btn-square btn-ghost">
                                {theme === "light" ? "🌙" : "☀️"}
                            </button>
                            }
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Navbar
