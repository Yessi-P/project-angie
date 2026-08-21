import { FaWhatsapp } from "react-icons/fa"
import Header from "../../common/Header"

import { LiaFacebook } from "react-icons/lia"
import { BiLogoTiktok } from "react-icons/bi"


export const Contact = ()=>{
   return (
  <>
    <Header />

    <div
      className="
        min-h-screen w-full
        bg-cover bg-center bg-no-repeat
        bg-[url('/src/assets/name.png')]
        overflow-x-hidden
        px-4 py-20
        sm:px-8
        md:px-12
        lg:px-20
      "
    >
    <div
  className="
    min-h-screen
    w-full
    bg-cover
    bg-center
    bg-no-repeat
    bg-[url('/src/assets/name.png')]
    overflow-x-hidden
    px-4
    py-10
    sm:px-8
    md:px-12
    lg:px-20
  "
>
  <div
    className="
      mx-auto
      flex
      max-w-6xl
      flex-col
      items-center
      pt-12
      sm:pt-16
      md:pt-14
      lg:pt-20
    "
  >

    {/* Título */}
    <div className="text-center">
      <h1
        className="
          text-3xl
          font-bold
          text-blue-800
          sm:text-4xl
          md:text-5xl
        "
      >
        Contáctanos
      </h1>

      <p
        className="
          mt-4
          max-w-3xl
          text-sm
          text-slate-600
          sm:text-base
          md:text-lg
        "
      >
        ¿Quieres asesorarte de nuestro servicio? No dudes en contactarnos.
      </p>
    </div>

    {/* Redes */}
    <div
      className="
        mt-8
        flex
        w-full
        flex-col
        items-center
        gap-5
        sm:mt-10
        md:flex-row
        md:justify-center
        md:gap-8
        lg:gap-12
      "
    >
      {/* Facebook */}
      <a
        href="https://www.facebook.com/angela.poveda.9022"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2"
      >
        <LiaFacebook
          size={50}
          className="text-blue-700"
        />
        <span className="text-xs text-blue-500 sm:text-sm">
          Angie Bdw (Modas)
        </span>
      </a>

      {/* TikTok */}
      <a
        href="https://www.tiktok.com/@confeccionesbrade"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2"
      >
        <BiLogoTiktok size={48} />

        <span className="text-xs sm:text-sm">
          Angie Bdw (Modas)
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/593960287495"
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex
          items-center
          gap-2
          text-green-700
          transition
          duration-300
          hover:text-green-500
        "
      >
        <FaWhatsapp size={48} />

        <span className="text-xs sm:text-sm">
          +593 96 028 7495
        </span>
      </a>
    </div>

  </div>
</div>
</div>

  </>
);
}

export default Contact;