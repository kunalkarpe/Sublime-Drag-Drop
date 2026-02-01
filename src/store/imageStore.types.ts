import type { Layout } from "react-grid-layout"

interface IImageProps {
    id: number
    image: string
}
interface IDroppedImageSchema {
    i: string
    x: number
    y: number
    w: number
    h: number
    image: string
}
interface IImageStoreSchema {
    defaultImage: IImageProps[]
    uploadedImage: IImageProps[]
    droppedImage: IDroppedImageSchema[]

    draggedImageId: number | null

    startDrag: (id: number) => void
    uploadImage: (image: IImageProps) => void
    handleDroppedImage: (id: number | string) => void
    updateLayout: (layouts: Layout) => void
    removeDroppedImage: (id: string) => void

}
export type { IImageProps, IDroppedImageSchema, IImageStoreSchema }