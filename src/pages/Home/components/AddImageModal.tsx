import { X } from 'lucide-react'
import { UiButton, UiModalWrapper } from '../../../Ui'
import UiFilenput from '../../../Ui/Input/UiFilenput'
interface IAddImageMOdalProps {
    title: string,
    description: string,
    handleClose: () => void,
    handleSubmit: () => void,
    selectedImage: File | null,
    setSelectedImage: React.Dispatch<React.SetStateAction<File | null>>

}
const AddImageModal = ({ handleSubmit, handleClose, title, description, selectedImage, setSelectedImage

}: IAddImageMOdalProps) => {
    return (
        <UiModalWrapper >
            <div className="flex flex-col h-full w-full gap-2">

                <div className="flex justify-between">
                    <div className="flex border-b border-secondary  items-start h-14 w-full justify-between" >

                        <div className="flex flex-col ">
                            <p className='font-semibold text-2xl  text-body'>{title}</p>
                            <p className='text-sm text-secondary font-semibold'>{description}</p>
                        </div>
                        <UiButton buttonType='tertiary' name='' onClick={handleClose} className='size-6   flex justify-center items-center mt-2 hover:cursor-pointer' icon={<X className='size-4 text-body' />} />
                    </div>
                </div>
                <UiFilenput label={"Upload Image"} onChange={(e) => setSelectedImage(e.target.value)} value={selectedImage} />
                <div className="flex gap-2 border-t border-secondary pt-2 mt-auto">
                    <UiButton buttonType='secondary' className='text-body' name='Cancel' onClick={handleClose} />
                    <UiButton buttonType='primary' name='Submit' onClick={handleSubmit} />
                </div>
            </div>
        </UiModalWrapper>
    )
}

export default AddImageModal
