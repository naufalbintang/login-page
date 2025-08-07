import './App.css'

export default function Input({name, label, icon, type, placeholder}) {
  return (
    <div>
      <label htmlFor={name} className='text-[20px] capitalize'>{label}</label>
      <div className='flex border-b-2 items-center'>
        <span className={`${icon} opacity-50`}></span>
        <input 
          type={type} 
          name={name} 
          id={`${name}-input`} 
          className='text-[16px] focus:outline-none w-full py-[12px] pl-[8px]' 
          placeholder={placeholder}
        />
      </div>
    </div>
  )
}