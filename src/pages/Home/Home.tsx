import { useState } from "react"
import GridLayout from "react-grid-layout"
import "react-grid-layout/css/styles.css"
import { WidthProvider } from "react-grid-layout/legacy"
import "react-resizable/css/styles.css"
import useImageStore from "../../store/useImageStore"
import { UiImageInput } from "../../Ui"
import AddImageModal from "./components/AddImageModal"
const ResponsiveGridLayout = WidthProvider(GridLayout)
const Home = () => {
    const defaultImage = useImageStore((s) => s.defaultImage)
    const draggedImageId = useImageStore((s) => s.draggedImageId)
    const droppedImage = useImageStore((s) => s.droppedImage)
    const updateLayout = useImageStore((s) => s.updateLayout)
    const handleDroppedImage = useImageStore((s) => s.handleDroppedImage)
    const startDrag = useImageStore((s) => s.startDrag)

    const [showModal, setShowModal] = useState(false)
    const [selectedImage, setSelectedImage] = useState<File | null>(null)

    return (
        <div className="flex flex-col  px-4 h-full">
            <div className="flex justify-between h-20 items-center">
                <div>
                    <p className="text-2xl font-semibold">Home</p>
                    <p className="text-sm font-semibold text-gray-500">
                        Drag, Drop, Add, Remove image
                    </p>
                </div>
                {/* <UiButton
                    buttonType="primary"
                    className="flex flex-row-reverse"
                    onClick={() => setShowModal(true)}
                    name="Upload Image"
                    icon={<Upload className="size-4" />}
                /> */}
            </div>

            <div className="flex flex-1 overflow-hidden gap-4 p-2">
                {/* left Panel */}
                <div className="w-4/12 shadow-lg ring-1 ring-gray-200 rounded-md overflow-y-auto">
                    <div className="grid grid-cols-2 gap-2">
                        {defaultImage.map((img) => (
                            <UiImageInput
                                key={img.id}
                                draggable
                                onDragStart={() => startDrag(img.id)}
                                src={img.image}
                                className="h-40 w-44"
                            />
                        ))}
                    </div>
                </div>

                {/* Right panel */}
                <div
                    className="w-full overflow-y-auto h-[calc(100vh-150px)] rounded-md px-4 no-scrollbar bg-gray-100"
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
                                className="bg-white h-full p-2 rounded overflow-hidden flex items-center justify-center"
                            >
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

            {showModal && (
                <AddImageModal
                    title="Add Image"
                    description="Upload image in jpg,png,svg"
                    handleClose={() => setShowModal(false)}
                    selectedImage={selectedImage}
                    setSelectedImage={setSelectedImage}
                    handleSubmit={() => { }}
                />
            )}
        </div>
    )
}

export default Home
