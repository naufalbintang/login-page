import './App.css';

export default function LoginButton({name}){
    return(
        <button className='w-full h-fit text-center rounded-full py-1 bg-[linear-gradient(90deg,_#E839F6_19.23%,_#60D7DD_100%)]'>
            <p className='capitalize text-[16px] text-white font-semibold'>{name}</p>
        </button>
    )
}