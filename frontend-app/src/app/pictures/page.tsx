'use client'

import React, { useEffect } from 'react'
import { imageType } from '../type/type';
import { api } from "../lib/axios";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function PicturePage() {
  const [imageData, setImageData] = useState<imageType[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  // fecthing api 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const rest = await api.get('/products')
        setImageData(rest.data)
      } catch (err) {
        setError('FAILED TO FETCH DATA')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  },[])

  if (loading) return <div className="flex items-center justify-center ">Loading</div>
  if (error) return <div className="flex items-center justify-center ">❌{error}</div>

  return (
    <div className='max-w-6xl mx-auto'>
       <button type="button" onClick={()=> router.push('/')} className="bg-black px-4 py-2 border rounded-full text-white mt-8">
          Back to home
        </button>
      <h1 className='text-center text-4xl font-semibold mt-12'>Picture Gallery</h1>

      <div className='grid grid-cols-3 gap-8 mt-12'>
        {imageData.map((item, i) => {
          return (
            <div key={i} className='py-4 border rounded-lg flex flex-cols justify-between relative group cursor-pointer'>
              <div className='absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center'>
                <div className='text-center'>
                  <p>{item.name}</p>
                  <p>{item.url}</p>
                </div>
              </div>
              <div className='w-full h-[20vh] relative border '>
                 <Image src={item.url} alt={''} fill className='object-cover object-contain'/>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
