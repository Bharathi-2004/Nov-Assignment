import { Link } from 'react-router-dom';
import bg from '../assets/Background.png';
import Shoppingdata from './Shoppingdata';

function Shopping(){
    return(
        <>
        <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        // minHeight: '100vh',
      }}>

    <div className="flex items-center justify-between bg-white rounded-b-md shadow-2xl px-8 py-3 mx-4">

            <h2 className="text-2xl font-bold text-slate-900">Mega<span className="text-2xl font-bold text-sky-500">Store</span></h2>
            <nav className="flex gap-5 font-semibold">
                <a href="">Home</a>
                <a href="">Shop</a>
                <a href="">About</a>
                <a href="">Contact</a>
                
            </nav>
            <Link to="/" className="bg-red-600 text-white px-5 py-2 rounded-full">Logout</Link>
            
        </div>
        <div className="flex-col text-center">
            <p className="bg-blue-600 w-15 h-1.5 rounded-full mx-auto mb-3"></p>
            <h1 className="text-4xl font-bold text-slate-900">Our Latest <span className="text-2=4xl font-bold text-blue-600">Collection</span></h1>
            <p className='text-gray-700 text-md'>Discover amazing products at best prices.</p>
        </div>
        <div className='flex flex-wrap justify-center gap-10 p-5 mt-8'>
            <Shoppingdata />
        </div>
    <div className="text-center bg-blue-200 shadow-2xl rounded-t-3xl py-3 mt-20">

                <p className='text-gray-900'><b>© 2025 MegaStore.</b>All rights reserved.</p>
                
               </div>

    
      
    </div>

    
        
        </>
    );
}
export default Shopping;