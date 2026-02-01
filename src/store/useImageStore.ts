import { create, type StateCreator } from "zustand"
import { devtools, persist } from "zustand/middleware"
import { Img1, Img2, Img3, Img4, Img5, Img6 } from "../assets/index"
import type { IImageStoreSchema } from "./imageStore.types"

const imageStore: StateCreator<
    IImageStoreSchema,
    [["zustand/devtools", never], ["zustand/persist", unknown]],
    []
> = (set, get) => ({
    defaultImage: [
        { id: 1, image: Img1 },
        { id: 2, image: Img2 },
        { id: 3, image: Img3 },
        { id: 4, image: Img4 },
        { id: 5, image: Img5 },
        { id: 6, image: Img6 },
    ],
    uploadedImage: [],
    droppedImage: [],

    draggedImageId: null,
    startDrag: (id: number) => set({ draggedImageId: id }),

    uploadImage: (image) => {
        console.log(image)
        return set((state) => ({
            defaultImage: [...state.defaultImage, image]
        }))
    },
    handleDroppedImage: (id) => {
        const image = get().defaultImage.find(
            (img) => +img.id === +id
        )

        if (!image) return

        set((state) => ({
            defaultImage: state.defaultImage.filter(
                (img) => img.id !== image.id
            ),
            droppedImage: [
                ...state.droppedImage,
                {
                    i: String(image.id),
                    x: 0,
                    y: 0,
                    w: 3,
                    h: 2,
                    image: image.image,
                },
            ],
            draggedImageId: null,
        }))
    },
    removeDroppedImage: (id: string) => {
        const dropped = get().droppedImage.find(
            (img) => img.i === id
        )

        if (!dropped) return

        set((state) => ({
            droppedImage: state.droppedImage.filter(
                (img) => img.i !== id
            ),
            defaultImage: [
                ...state.defaultImage,
                {
                    id: Number(dropped.i),
                    image: dropped.image,
                },
            ],
        }))
    },

    updateLayout: (layouts) =>
        set((state) => {
            let hasChanged = false

            const updated = state.droppedImage.map((item) => {
                const newLayout = layouts.find((l) => l.i === item.i)

                if (!newLayout) return item
                const changed =
                    item.x !== newLayout.x ||
                    item.y !== newLayout.y ||
                    item.w !== newLayout.w ||
                    item.h !== newLayout.h

                if (changed) hasChanged = true

                return changed ? { ...item, ...newLayout } : item
            })


            if (!hasChanged) return state

            return { droppedImage: updated }
        }),
})

const useImageStore = create(
    devtools(
        persist(imageStore, {
            name: "image-store"
        })
    )
)
export default useImageStore