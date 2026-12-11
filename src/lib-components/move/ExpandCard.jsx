

export default function ExpandCard() {
    return (
        <div className="relative flex items-center justify-center w-full h-screen">
            <div className="group relative flex flex-col justify-center items-center w-80 h-72 hover:h-96 transition-all duration-300 bg-white rounded-lg">
                <div className="absolute top-5 w-72 h-44 bg-red-400/40 rounded-md transition-all duration-300 
                    group-hover:-top-20 group-hover:scale-75">
                    <img src="" alt="" />
                </div>
                <div className=" absolute w-full h-7 px-4 text-center text-balance top-60 overflow-hidden transition-all duration-300
                    group-hover:h-fit group-hover:top-30">
                    <h2 className="font-bold text-xl">Title</h2>
                    <p>
                        Lorem ipsum, dolor sit aque obcaecati vero mollitia voluptates maiores asperiores?
                        Lorem ipsum, dolor sit aque obcaecati vero mollitia voluptates maiores asperiores?
                    </p>
                </div>
            </div>
        </div>
    );
}