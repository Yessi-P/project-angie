import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from "react";

const Header = () => { 

  const [visible, setVisible] = useState(false);
  return (
    
    <nav className="bg-violet-950  py-8 shadow-m fixed z-50 w-full  ">
      <div className="container mx-auto hidden sm:flex justify-end items-center fixed top-6 right-10 overflow-hidden ">
        <h1 className="text-3xl "></h1>
        <nav className="flex gap-40 font-bold text-slate-300">
          <a href="/" className="ml-6 hover:underline ">
            Inicio
          </a>

          <a href="/information" className="ml-6 hover:underline">
            Trabajos Realizados
          </a>
           <a href="/contact" className="ml-6 hover:underline ">
            Contacto
          </a>
         
        </nav>
      </div> 
      <img src="/src/assets/titulo.png" className="sm:hidden h-11 rounded-full fixed top-3 " alt="" />
      <RxHamburgerMenu size={25} className="sm:hidden end-2 top-5 fixed cursor-pointer" onClick={() => setVisible(!visible)} >
      </RxHamburgerMenu>
       {visible && (
        <ul className="absolute top-16 right-0  bg-cyan-600 text-gray-300 font-bold flex flex-col items-center gap-4 py-6 md:hidden">
          <li><a href="/" className="hover:underline">Inicio</a></li>
          <li><a href="/information" className="hover:underline">Trabajos Realizados</a></li>
          <li><a href="/contact" className="hover:underline">Contacto</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Header;
