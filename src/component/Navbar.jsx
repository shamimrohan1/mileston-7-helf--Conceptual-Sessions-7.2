import React from 'react';
import Container from './Container';

const Navbar = () => {
    return (
        <div className="bg-purple-100 shadow-md border-b-[0.5px] border-gray-300">

           <Container>
                     <nav className="px-8 py-4 flex justify-between items-center ">
                <h1 className="md:text-xl text-sm font-bold">PH University</h1>

                <div className="md:flex hidden itmes-center gap-6">
                    <a href="#" className="text-gray-800">Home</a>
                    <a href="#" className="text-gray-800">Faculty</a>
                    <a href="#" className="text-gray-800" >Students</a>
                    <a href="#" className="text-gray-800" >Contact</a>
                
                    <button className="bg-yellow-500 hover:bg-white hover:text-blue-900 text-blue-900 font-bold py-2 px-6 rounded-lg transition duration-300">
                        Register
                    </button>
                </div>
            </nav>
           </Container>
        </div>
    );
};

export default Navbar;