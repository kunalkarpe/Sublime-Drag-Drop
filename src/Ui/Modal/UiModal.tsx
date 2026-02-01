import type { JSX } from "react"

interface IModalWrapperPropsSchema {
    className?: string, children: JSX.Element
}
const UiModalWrapper = ({ children, className }: IModalWrapperPropsSchema) => {
    return (
        < >

            <div className="fixed inset-0 z-50 bg-black/20" />


            <div className="fixed inset-0 overflow-y-auto z-50 ">
                <div className="flex min-h-full items-center justify-center p-4">
                    <div className={`flex z-10 h-96 w-96 bg-white rounded-lg items-center justify-center p-4 ${className}`}>
                        {children}
                    </div>
                </div>

            </div>
        </>
    )
}

export default UiModalWrapper
