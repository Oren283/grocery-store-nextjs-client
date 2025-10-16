import Sidebar from '@/components/Sidebar'
import React from 'react'

const page = () => {
  return (
    <section className='py-5 bg-white'>
        <div className='container flex gap-4'>
            <div className='sidebarWrapper w-[18%]'>
                <Sidebar/>
            </div>


            <div className='rightContent w-[82%] bg-gray-300 h-[100px]'>

            </div>



        </div>
    </section>
  )
}

export default page