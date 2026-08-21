import Header from "../../common/Header";
import Footer from "../../common/Footer";

import Services from "../../common/Services";

const Home = () => {
  return (
    <>
     <Header />
      <div className=" flex md:xl:h-screen w-screen h-72 bg-cover bg-center sm:bg-[url('/src/assets/fondo.png')] bg-[url('/src/assets/name.png')] overflow-hidden ">
          <div className="  relative  bg-transparent opacity-95"></div>

        
<div className="absolute left-1/2 transform -translate-x-1/2 sm:md:lg:top-72 top-32 text-cyan-950 font-bold text-center w-full max-w-xl flex flex-col items-center">
    <h1 className="sm:text-5xl text-2xl text-violet-950">CONFECCIONES</h1>
    <h1 className="sm:text-4xl sm:ml-0 text-lg text-violet-800" style={{ fontFamily: '"Great Vibes", cursive' }}>Angie BDW</h1>
</div>
      </div>

      <Services />

      <Footer />
    </>
  );
};

export default Home;

