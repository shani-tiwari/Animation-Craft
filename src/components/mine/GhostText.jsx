

export default function GhostText(){
    const arr = ['g', 'h', 'o', 's', 't'];
    return(
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <span className=" cursor-default flex text-white text-9xl uppercase">
                {
                    arr.map(ch => 
                        <span className=" transition-all duration-[1.5s] text-shadow-[0_0_25px_#000]
                        hover:blur-md hover:opacity-0 hover:scale-200 hover:translate-y-[-50%]" 
                        key={ch}
                        >
                            {ch}
                        </span>
                    )
                }
            </span>
        </section>
    )
}