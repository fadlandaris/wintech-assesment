'use client'
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter()
 
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-semibold uppercase">Welcome to picture Gallery</h1>
        <div className="text-center flex justify-center my-8">
          <p className="text-center w-1/2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, hic nisi aliquid veniam obcaecati autem vitae eaque quasi. Est, repudiandae!</p>
        </div>
        <div className="flex items-center justify-center gap-x-2">
          <button type="button" onClick={()=> router.push('/pictures')} className="bg-black px-4 py-2 border rounded-full text-white">
            View Gallery
          </button>
           <button className="bg-white text-black border rounded-full px-4 py-2">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
