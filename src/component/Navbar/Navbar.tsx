import { SublimeLogo } from "../../assets"
import { UiImageInput } from "../../Ui"

const Navbar = () => {
    return (
        <nav className='h-14 border-b border-gray-300 flex items-center font-semibold text-2xl px-4'>
            <UiImageInput src={SublimeLogo} className="w-auto h-10" />
        </nav>
    )
}

export default Navbar
