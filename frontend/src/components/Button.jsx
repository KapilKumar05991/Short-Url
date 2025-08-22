function Button({children, onClick, disabled=false}) {
    return (
        <button disabled={disabled} className="bg-blue-400 my-1 font-semibold cursor-pointer px-2 py-1 rounded-sm" onClick={onClick}>{children}</button>
    )
}

export default Button