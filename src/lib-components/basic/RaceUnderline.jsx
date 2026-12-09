

export default function RaceUnderline(){
    return(
        <section className="relative w-full h-screen flex flex-col items-center justify-center bg-black">
            <style>{css}</style>
            <h1 class="text-3d text-3xl text-white relative">@theshanitiwari</h1>
        </section>
    )
};

const css = `
.text-3d {
        text-shadow: 0 1px 0 #000, 0 2px 0 #000, 0 3px 0 #000, 0 4px 0 #000,
          0 5px 0 #000, 0 6px 0 transparent, 0 7px 0 transparent;
      }

      /* Underline Animation */
      h1::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -10px;
        width: 100%;
        height: 2px;
        background-color: rgb(255, 255, 255);
        transform: scaleX(0);
        transform-origin: right;
        transition: transform 0.4s ease-out;
        border-radius: 50px;
      }

      h1:hover::after {
        transform: scaleX(1);
        transform-origin: left;
      }
`;