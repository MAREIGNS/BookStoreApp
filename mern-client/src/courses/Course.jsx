import React from 'react'
import list from "../../public/list.json";
import Cards from '../components/Cards';
import { Link } from 'react-router-dom';

function Course() {
        const filterdata=list.filter(data=>data.Category=="Free");
    
  return (
    <>
    <div className='container max-w-screen-2xl md:px-20 p-4 mt-28' >
        <div className='text-center'>
            <h1 className='font-bold text-3xl '>We Are Delighted to have Youe <span className='text-pink-600'>Here!</span></h1>
           <p>This sis njkvsndvbf; nfg bnb nufgbnmgn  jgbfv fvbl;dfbnfv mdfbnjnbg bfg b ln, nhndfnv djn bfgblnbhm  bnhmbn fgbmfgbf bfgn ffgbfgbfgbfg b fgb
           This sis njkvsndvbf; nfg bnb nufgbnmgn  jgbfv fvbl;dfbnfv mdfbnjnbg bfg b ln, nhndfnv djn bfgblnbhm  bnhmbn fgbmfgbf bfgn ffgbfgbfgbfg b fgb</p>
        <Link to={'/'}><button className='bg-pink-500 rounded text-white p-3 mt-6'>Back</button></Link>
        </div>
        
        <div className='mt-12 grid grid-cols-1 md:grid-cols-3 m-3'>
            
                {filterdata.map(item=>
                        
                           <div className='m-6'><Cards item={item} key={item.Id}/></div>
                        )}

            
        </div>

    </div>
     
    </>
  )
}

export default Course
