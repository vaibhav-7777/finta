

const Hero = () => {
  return (
    <div className="px-4 py-4 flex items-center flex-col w-full my-20">
        <button className="border px-4 py-1 rounded-full border-gray-200 hover:bg-gray-200 transition cursor-pointer duration-200 bg-gray-100 text-gray-600">
            What are early stage tax requirements? 
        </button>

        <div>
            <h1 className="font-medium mt-10 text-7xl text-black tracking-tighter text-center">
                Magically simplify<br/>accounting and taxes
            </h1>
            <p className="max-w-2xl text-center mt-4 mx-auto text-lg  text-neutral-700">
                Automated bookkeeping ,effortlessly tax filing,real-time insight up in 10 mins. Back to building by 4:09pm
            </p>
        </div>
        <div className="flex items-center gap-4 mt-10">
            <button className="cursor-pointer bg-[#2579F4] px-4 py-4 rounded-lg text-white font-bold shadow-lg text-shadow-md tracking-wide">Start free trial</button>
            <button className="cursor-pointer px-4 py-4 rounded-lg text-black font-medium shadow-lg text-shadow-md tracking-wide">Pricing </button>
        </div>
      
    </div>
  )
}

export default Hero
