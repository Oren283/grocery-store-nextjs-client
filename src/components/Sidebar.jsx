"use client"
import { Button } from '@mui/material'
import React, { useState } from 'react'
import { LiaAngleDownSolid } from "react-icons/lia";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import {Collapse} from 'react-collapse';
import { LiaAngleUpSolid } from "react-icons/lia";
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';

const Sidebar = () => {

const [isOpenCatFilter, setIsOpenCatFilter] = useState(true);
const [price, setPrice] = useState([0,30000]);

  return (
    <aside className='sticky top-[150px] flex flex-col gap-5'>
        <div className='box'>
           <div className='flex items-center justify-between mb-2'>
                <h3 className='text-[16px] font-[600] text-gray-700'>
                    Shop by Category
                </h3>
                <Button className=' !min-w-[35px] !w-[35px] !h-[35px] !rounded-full !text-gray-800 hover:!bg-gray-200 css-1c69r7k' onClick={() => setIsOpenCatFilter(!isOpenCatFilter)}>
                    {isOpenCatFilter === true ? <LiaAngleUpSolid size={20} className='text-gray-800'  /> :<LiaAngleDownSolid size={20} className='text-gray-800' />}
                    
                </Button>
           </div>
        <Collapse isOpened={isOpenCatFilter}>
              <div className='scroll overflow-scroll max-h-[250px]'>
                 <FormGroup>
                    <FormControlLabel control={<Checkbox  />} label="Fruits & Vegetables" />
                    <FormControlLabel control={<Checkbox  />} label="Meats & Seafood" />
                    <FormControlLabel control={<Checkbox  />} label="Breaksfast & Dairy" />
                    <FormControlLabel control={<Checkbox  />} label="Breads & Bakery" />
                    <FormControlLabel control={<Checkbox  />} label="Beverages" />
                    <FormControlLabel control={<Checkbox  />} label="Frozen Foods" />
                    <FormControlLabel control={<Checkbox  />} label="Biscuits & Snacks" />
                    <FormControlLabel control={<Checkbox  />} label="Grocery & Staples" />
                </FormGroup>
            </div>
        </Collapse>
          

        </div>

        <div className='box'>
            <div className='flex items-center justify-between mb-4'>
                 <h3 className='text-[16px] font-[600] text-gray-700'>
                    Filter By Price
                </h3>
            </div>

            <div className='flex items-center justify-between mt-2'>
                <span className='text-gray-700 text-[14px]'>{price[0]}</span>
                <span className='text-gray-700 text-[14px]'>{price[1]}</span>
            </div>

             <RangeSlider
                value={price}
                onInput={setPrice}
                min={100}
                max={30000}
                setp={5}
             />
        </div>

    </aside>
  )
}

export default Sidebar