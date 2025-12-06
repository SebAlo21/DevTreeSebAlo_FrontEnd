interface ErrorMessageProps {
    children: React.ReactNode
}

export const ErrorMessage =({children}:ErrorMessageProps)=>{
    return(
        <div className="text-red-400 text-sm font-bold">
            {children}
        </div>
    )
}