
function Cardstyle(props){
    return(
        <>
            <div className=' w-65 flex-col text-center bg-white rounded-3xl shadow-xl'>
                <img src={props.image} 
                alt='Tshirt image'
                 className='h-50 w-60 mx-auto my-2 rounded-full'></img>
                <p className='font-semibold text-xl font-sans text-blue-750'>{props.name}</p>
                <b className='text-sky-600 text-2xl font-mono font-bold shadow-2xl'>{props.price}</b><s className='text-gray-700 text-mauve-700 font-semibold'>₹499</s>
                <p className='text-amber-400 font-bold text-md'>{props.rate}</p>
                <button   type="button" className="bg-sky-600 text-white px-5 py-2 rounded-3xl mb-2">{props.button}</button>
            </div>
      
        </>
    );
}
export default Cardstyle;