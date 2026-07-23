import React from 'react'
import { useState } from 'react';
import { dataContext } from '../context/UserContext';
import axios from 'axios';

export default function Signup() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const {serverURL} = React.useContext(dataContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Submitting Data:", { name, email, password });
      const response = await axios.post(serverURL + '/api/signup', {name, email, password}, {withCredentials: true});
      console.log("Signup Response Data:", response.data);
      
    }  catch (error) {
      // This will print the actual error message sent by your backend!
      console.log("Backend Error:", error.response?.data);
    }
  }


  return (
    <div className="w-full min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#141f1f] rounded-2xl flex flex-col items-center p-8 gap-6 shadow-2xl border border-gray-800">
        
        {/* Header */}
        <div className="text-center w-full">
          <h1 className="text-white text-3xl font-bold tracking-wide">Sign Up</h1>
          <p className="text-gray-400 text-sm mt-2">Create your account to get started</p>
        </div>

        <form className="flex flex-col items-center justify-center w-full gap-4" onSubmit={handleSubmit}>
          
          {/* Name Input */}
          <input 
            type="text" 
            placeholder="Full Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-12 bg-[#1c2a2a] text-white placeholder-gray-500 outline-none border border-transparent focus:border-teal-500 rounded-lg px-4 transition-all duration-300" 
          />
          
          {/* Email Input */}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 bg-[#1c2a2a] text-white placeholder-gray-500 outline-none border border-transparent focus:border-teal-500 rounded-lg px-4 transition-all duration-300" 
          />
          
          {/* Password Input */}
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-12 bg-[#1c2a2a] text-white placeholder-gray-500 outline-none border border-transparent focus:border-teal-500 rounded-lg px-4 transition-all duration-300" 
          />
          
          {/* File Input (Styled for Dark Mode) */}
          <div className="w-full">
            <label className="text-xs text-gray-400 mb-1 block ml-1">Profile Picture</label>
            <input 
              type="file" 
              className="w-full text-sm text-gray-400 bg-[#1c2a2a] rounded-lg cursor-pointer
                file:mr-4 file:py-3 file:px-4 
                file:rounded-l-lg file:border-0 
                file:text-sm file:font-semibold 
                file:bg-teal-600 file:text-white 
                hover:file:bg-teal-500 file:transition-all" 
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full h-12 mt-4 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(20,184,166,0.3)]"
          >
            Create Account
          </button>

        </form>

        {/* Footer Link */}
        <p className="text-gray-400 text-sm">
          Already have an account? <a href="#" className="text-teal-400 hover:text-teal-300 hover:underline">Log in</a>
        </p>

      </div>
    </div>
  );
}


