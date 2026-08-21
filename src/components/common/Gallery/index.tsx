export const Gallery = () => {
  const data = [
    {
      imageLink: "/src/assets/de.png",
    },
    {
      imageLink: "/src/assets/diseño1.png",
    },
    {
      imageLink: "/src/assets/diseño2.png",
    },
    {
      imageLink: "/src/assets/diseño3.png",
    },
    {
      imageLink: "/src/assets/d1.png",
    },
    {
      imageLink: "/src/assets/d2.png",
    },
    {
      imageLink: "/src/assets/d3.png",
    },
    {
      
      imageLink: "/src/assets/d4.png",
    },
     {
      imageLink: "/src/assets/d5.png",
    },
    {
      imageLink: "/src/assets/d6.png",
    },
    {
      imageLink: "/src/assets/d7.png",
    },
    {
      
      imageLink: "/src/assets/d8.png",
    },
     {
      imageLink: "/src/assets/d9.png",
    },
    {
      imageLink: "/src/assets/d10.png",
    },
    {
      imageLink: "/src/assets/d11.png",
    },
    {
      
      imageLink: "/src/assets/d12.png",
    },
     {
      imageLink: "/src/assets/d13.png",
    },
    {
      imageLink: "/src/assets/d14.png",
    },
    {
      imageLink: "/src/assets/d15.png",
    },
    {
      
      imageLink: "/src/assets/d16.png",
    },
     {
      imageLink: "/src/assets/d17.png",
    },
    {
      imageLink: "/src/assets/d18.png",
    },
    {
      imageLink: "/src/assets/d19.png",
    },
    {
      
      imageLink: "/src/assets/d20.png",
    },
     {
      imageLink: "/src/assets/d21.png",
    },
    {
      imageLink: "/src/assets/d22.png",
    },
     {
      imageLink: "/src/assets/d23.png",
    },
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