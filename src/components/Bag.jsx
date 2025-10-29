import React from 'react'
import { useSelector } from 'react-redux'
import BagItems from './BagItems'
import Cost from './Cost'
import EmptyBag from './EmptyBag'

function Bag() {
    const list=useSelector((state)=>state.myntra.List)
    if(list.length===0){
        return(
            <div className='min-h-135 sm:flex justify-center items-center gap-20 bg-gray-100 pt-3'>
                <EmptyBag/>
            </div>
        )
    }
    return (
        <div className='min-h-135 sm:flex justify-center mt-22 gap-20 bg-gray-100 pt-3'>
                {/* add to bag items */}
            <div>
                {
                    list.map((item)=>(
                        <BagItems key={item.id} item={item}/>
                    ))
                }
            </div>
            {/* total money */}
            <div className='bg-white h-[250px] w-[300px] flex justify-center items-center'>
                <Cost list={list}/>
            </div>
            
        </div>
    )
}

export default Bag
