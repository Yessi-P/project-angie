import de from "../../../assets/de.png";
import diseño1 from "../../../assets/diseño1.png";
import diseño2 from "../../../assets/diseño2.png";
import diseño3 from "../../../assets/diseño3.png";
import d1 from "../../../assets/d1.png";
import d2 from "../../../assets/d2.png";
import d3 from "../../../assets/d3.png";
import d4 from "../../../assets/d4.png";
import d5 from "../../../assets/d5.png";
import d6 from "../../../assets/d6.png";
import d7 from "../../../assets/d7.png";
import d8 from "../../../assets/d8.png";
import d9 from "../../../assets/d9.png";
import d10 from "../../../assets/d10.png";
import d11 from "../../../assets/d11.png";
import d12 from "../../../assets/d12.png";
import d13 from "../../../assets/d13.png";
import d14 from "../../../assets/d14.png";
import d15 from "../../../assets/d15.png";
import d16 from "../../../assets/d16.png";
import d17 from "../../../assets/d17.png";
import d18 from "../../../assets/d18.png";
import d19 from "../../../assets/d19.png";
import d20 from "../../../assets/d20.png";
import d21 from "../../../assets/d21.png";
import d22 from "../../../assets/d22.png";
import d23 from "../../../assets/d23.png";


export const Gallery = () => {
 const data = [
  { imageLink: de },
  { imageLink: diseño1 },
  { imageLink: diseño2 },
  { imageLink: diseño3 },
  { imageLink: d1 },
  { imageLink: d2 },
  { imageLink: d3 },
  { imageLink: d4 },
  { imageLink: d5 },
  { imageLink: d6 },
  { imageLink: d7 },
  { imageLink: d8 },
  { imageLink: d9 },
  { imageLink: d10 },
  { imageLink: d11 },
  { imageLink: d12 },
  { imageLink: d13 },
  { imageLink: d14 },
  { imageLink: d15 },
  { imageLink: d16 },
  { imageLink: d17 },
  { imageLink: d18 },
  { imageLink: d19 },
  { imageLink: d20 },
  { imageLink: d21 },
  { imageLink: d22 },
  { imageLink: d23 },
  ];

return (
  <div
    className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      xl:grid-cols-4
      gap-5
      mt-6
      px-4
      sm:px-6
      md:px-8
      lg:px-10
    "
  >
    {data.map(({ imageLink }, index) => (
      <div
        key={index}
        className="
          w-full
          aspect-[4/5]
          overflow-hidden
          rounded-lg
          border-4
          border-yellow-300
          bg-white
        "
      >
        <img
          src={imageLink}
          alt={`Imagen ${index + 1}`}
          className="
            w-full
            h-full
            object-cover
            block
            transition-transform
            duration-300
            hover:scale-105
          "
        />
      </div>
    ))}
  </div>
);
}