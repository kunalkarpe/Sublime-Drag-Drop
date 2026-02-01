import { X } from "lucide-react"
import GridLayout from "react-grid-layout"
import "react-grid-layout/css/styles.css"
import { WidthProvider } from "react-grid-layout/legacy"
import "react-resizable/css/styles.css"
import useImageStore from "../../store/useImageStore"
import { UiButton, UiImageInput } from "../../Ui"
const ResponsiveGridLayout = WidthProvider(GridLayout)

const Home = () => {
    const defaultImage = useImageStore((s) => s.defaultImage)
    const draggedImageId = useImageStore((s) => s.draggedImageId)
    const droppedImage = useImageStore((s) => s.droppedImage)
    const updateLayout = useImageStore((s) => s.updateLayout)
    const handleDroppedImage = useImageStore((s) => s.handleDroppedImage)
    const startDrag = useImageStore((s) => s.startDrag)
    const removeDroppedImage = useImageStore(
        (state) => state.removeDroppedImage
    )

    return (
        <div className="flex flex-col  px-4 h-full">
            <div>
                <p className="text-2xl font-semibold">Home</p>
                <p className="text-sm font-semibold text-gray-500">
                    Drag, Drop, Add, Remove image
                </p>
            </div>



            <div className="flex flex-1 overflow-hidden gap-4 p-2">
                {/* left Panel */}
                <div className="w-4/12 shadow-lg ring-1 ring-gray-200 rounded-md overflow-y-auto">
                    <div className="grid grid-cols-2 gap-2">
                        {defaultImage?.length > 0 ? defaultImage.map((img) => (
                            <UiImageInput
                                key={img.id}
                                draggable
                                onDragStart={() => startDrag(img.id)}
                                src={img.image}
                                className="h-40 w-44"
                            />
                        )) : (
                            <div className="flex justify-center items-center w-90 h-130 font-semibold text-2xl">
                                No Images to Add
                            </div>
                        )}
                    </div>
                </div>

                {/* Right panel */}
                <div
                    className="w-full overflow-y-auto h-[calc(100vh-120px)] rounded-md px-4 no-scrollbar bg-gray-100"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                        if (draggedImageId) handleDroppedImage(draggedImageId)
                    }}
                >
                    <ResponsiveGridLayout
                        layout={droppedImage}
                        cols={12}
                        rowHeight={50}

                        onLayoutChange={updateLayout}
                    >
                        {droppedImage.map((item) => (
                            <div
                                key={item.i}
                                className="bg-white group h-full p-2 rounded overflow-hidden flex flex-col items-center justify-center"
                            >
                                <UiButton buttonType="tertiary" className="absolute  top-2.5 right-1.5 ring-1 bg-white ring-gray-300 h-4 w-4 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200" name="" onClick={() => { removeDroppedImage(item.i) }} icon={<X className="size-3 text-gray-600" />} />
                                <UiImageInput
                                    src={item.image}
                                    draggable={false}
                                    className="w-44 h-44 "
                                />
                            </div>
                        ))}
                    </ResponsiveGridLayout>
                </div>
            </div>


        </div>
    )
}

export default Home
