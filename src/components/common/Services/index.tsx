import video from "../../../assets/video.mp4";

const Services = () => {
  return (
    <div className=" bg-indigo-300 pb-8 justify-center w-screen ">
      <h2 className="text-3xl text-violet-950 font-bold text-center pt-7 ">
        {" "}
        Nuestros Servicios
      </h2>
      <p className="sm:text-2xl text-lg font-medium text-center  text-violet-700 mt-7">
        Angie Bdw ofrece la confección de ropa deportiva,{" "}
      </p>
      <p className="sm:text-2xl text-lg font-medium text-center  text-violet-700 ">
        uniformes (escuelas, colegios , empresas), con sublimación
        personalizada.
      </p>

      <div className="flex justify-center items-center  p-4">
         <video
          src={video}
          controls
          className="rounded-lg sm:h-96 sm:w-96 h-52 w-52"
        />
      </div>
    </div>
  );
};

export default Services;
