import Header from "../../common/Header";
import { Gallery } from "../../common/Gallery";

const Information = () => {
  return (
    <>
      <Header />

      <div
        className="min-h-screen w-full bg-cover bg-center
          bg-fixed
          bg-[url('/src/assets/fondo.png')]
          px-4
          py-10
          sm:px-6
          md:px-8
          lg:px-12
          xl:px-16
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-7xl
            pt-8
            sm:pt-10
            md:pt-12
            lg:pt-14
          "
        >
          <div className="text-center">
            <h1
              className="
                text-2xl
                font-bold
                text-blue-950

                sm:text-3xl
                md:text-4xl
                lg:text-5xl
              "
            >
              Nuestros Trabajos Realizados
            </h1>

            <p
              className="
                mt-3
                text-base
                text-cyan-800

                sm:text-lg
                md:text-xl
                lg:text-2xl
              "
            >
              Confecciones Angie trabajando con calidad y amor.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 md:mt-12">
            <Gallery />
          </div>
        </div>
      </div>
    </>
  );
};

export default Information;
