import { useState } from 'react'


const ColorChange = () => {
  const [color, setColor] = useState('olive');
  return (
    <div className='w-full h-full duration-200 py-8' style={{backgroundColor:color}} >
      <div className='text-center text-4xl font-bold mb-8'>Background Color Changer</div>
      <div className='flex inset-x-0 gap-4 p-4 justify-center bottom-12 fixed'>
        <div className='flex justify-center flex-wrap gap-4 shadow-2xl p-3 bg-gray-800 rounded-full'>
          <button onClick={() => setColor('red')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "red"}} >
            Red
          </button>
          <button onClick={() => setColor('green')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "green"}} >
            Green
          </button>
          <button onClick={() => setColor('blue')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "blue"}} >
            Blue
          </button>
          <button onClick={() => setColor('white')} className='text-black rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "white"}} >
            White
          </button>
          <button onClick={() => setColor('yellow')} className='text-black rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "yellow"}} >
            Yellow
          </button>
          <button onClick={() => setColor('gray')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "gray"}} >
            Gray
          </button>
          <button onClick={() => setColor('pink')} className='text-black rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "pink"}} >
            Pink
          </button>
          <button onClick={() => setColor('purple')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "purple"}} >
            Purple
          </button>
          <button onClick={() => setColor('black')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "black"}} >
            Black
          </button>
          <button onClick={() => setColor('orange')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "orange"}} >
            Orange
          </button>
          <button onClick={() => setColor('teal')} className='text-white rounded-full px-4 py-1 shadow-lg transform hover:scale-110 transition-transform' style={{backgroundColor : "teal"}} >
            Teal
          </button>
        </div>
      </div>
    </div>
  )
}

export default ColorChange