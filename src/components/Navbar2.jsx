import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {
     const navigate = useNavigate()

  return (
    <div className='bg-amber-700'>
      <button 
        onClick={() => [
            navigate('/')
        ]}
        className='bg-emerald-600 rounded active:scale-95 px-4 py-2 m-4 cursor-pointer'>
        Return To Home Page
      </button>
      <button 
        onClick={() => {
            navigate(-1)
        }}
        className='bg-emerald-600 rounded active:scale-95 px-4 py-2 m-4 cursor-pointer'>
        Back
      </button>
      <button
        onClick={() => {
            navigate(+1)
        }}
        className='bg-emerald-600 rounded active:scale-95 px-4 py-2 m-4 cursor-pointer'>
        Next
      </button>
    </div>
  )
}

export default Navbar2
