interface IFileInput {
    label: string
    value: File | null,
    onChange: Event
}
const UiFilenput = ({ value, onChange, label }: IFileInput) => {
    return (
        <div className='flex flex-col '>
            <p className="font-semibold text-md">{label}</p>
            <input type='file' value={value} onChange={onChange} className="ring-1 ring-gray-300 h-12 rounded-md text-center" />

        </div>
    )
}

export default UiFilenput
