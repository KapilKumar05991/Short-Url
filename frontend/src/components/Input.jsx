function Input({name,placeholder,required=true,type='text',value,onChange,disabled=false}) {
    return (
        <div className="my-2">
            <label htmlFor={name} className="text-lg block" >{name}</label>
            <input name={name} required={required} disabled={disabled} className="border w-full px-2 py-1 bg-white/20 border-black rounded-sm" id={name} type={type} placeholder={placeholder} value={value} onChange={onChange} />
        </div>
    )
}
export default Input