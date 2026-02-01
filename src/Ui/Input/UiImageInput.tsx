
interface IImageProps {
    src: string
    alt?: string
    className?: string
    draggable?: boolean
    onDragStart?: () => void
}
const UiImageInput = ({ src, className, alt = "This image is for some purpose", draggable = false, onDragStart }: IImageProps) => {
    return (
        <input type='image' src={src} alt={alt} className={`h-4 w-4 ${className}`} draggable={draggable} onDragStart={onDragStart} />
    )
}

export default UiImageInput
