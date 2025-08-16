import clsx from "clsx";

interface buttonType{
    isPending:boolean;
    text:string;
    type?:'button'|'submit'|'reset';
    className:string;
    children:React.ReactNode;
    onClick?:()=>void
}

export default function SubmitButton({onClick,children,isPending,text='submit',type='button',className}:buttonType) {
    return(
        <>
        <button className={className} onClick={onClick} 
       type={type} disabled={isPending} >{isPending?'Submitting':text}{children}</button>
        </>
    )
}