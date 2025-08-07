import './App.css'
import './Input'
import Input from './Input'
import LoginButton from './LoginButton'

export default function App() {
  return (
    <div className='bg-[linear-gradient(72deg,_#61D8DE_16.87%,_#E839F6_91.52%)] w-dvw h-dvh flex flex-col items-center justify-center font-poppins'>
      <div className='w-[512px] h-fit bg-gray-100 rounded-lg p-16 flex flex-col gap-6 items-center'>
        <div className='text-5xl font-bold'>
          <h1>Login</h1>
        </div>
        <form action="" className='flex flex-col w-full gap-6'>
          <Input 
            name='username'
            label='username'
            icon='material-symbols-light--person-outline'
            type='text'
            placeholder='Type your username'
          />
          <Input 
            name='password'
            label='password'
            icon='material-symbols-light--lock-outline'
            type='password'
            placeholder='Type your password'
          />
        </form>
        <div className='flex w-full justify-end text-[16px]'>
          <button className=''>Forgot password?</button>
        </div>
        <LoginButton name='login'/>
      </div>
    </div>
  )
}

