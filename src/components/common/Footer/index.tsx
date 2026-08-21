import { BiLogoTiktok } from "react-icons/bi";
import { LiaFacebook } from "react-icons/lia";

const Footer = () => {
  return (
    <footer className=" sm:w-screen w-auto bg-indigo-400 p-2 ">
      <div className="flex items-start flex-col-1 sm:gap-16 gap-2  ">
        <div className=" sm:text-3xl text-xl  font-bold text-violet-950 ">
          Siguenos
        </div>
       
        
        <a href="https://www.facebook.com/angela.poveda.9022" className="  ">
          <LiaFacebook size={50}  className="text-blue-700 font-bold  " />
        </a>

        <a href="https://www.tiktok.com/@confeccionesbrade" className=" text-black mt-1 ">
          <BiLogoTiktok size={38} />
        </a>
        
      </div>
   <p className="  font-bold text-violet-950 sm:text-2xl text-base text-center ">
        La pasión es lo que nos distingue del resto
      </p>
    </footer>
  );
};
export default Footer;
