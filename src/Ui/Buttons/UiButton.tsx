import type { JSX } from "react"

interface IButtonProps {
    name: string, icon?: JSX.Element, className?: string, onClick: () => void, buttonType: "primary" | "secondary" | "tertiary"
}

const UiButton = ({ name, onClick, buttonType, icon, className }: IButtonProps) => {
    if (buttonType === "primary") {

        return (
            <button type='button' onClick={onClick} className={`w-44 h-10 rounded-md flex items-center justify-center gap-2  text-white ring-1 bg-primary/80 ring-primary/80 hover:cursor-pointer ${className}`}>
                <p className="font-medium"> {name}</p>
                {icon}
            </button>
        )
    }
    if (buttonType === "secondary") {

        return (
            <button type='button' onClick={onClick} className={`w-44 h-10 rounded-md   ring-1   ring-secondary/80 hover:cursor-pointer ${className}`}>
                {icon}
                <p className="font-medium"> {name}</p>
            </button>
        )
    }
    if (buttonType === "tertiary") {

        return (
            <button type='button' onClick={onClick} className={`hover:cursor-pointer ${className}`}>
                {icon}
                <p className="font-medium"> {name}</p>
            </button>
        )
    }
}

export default UiButton
