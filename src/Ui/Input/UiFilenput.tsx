interface IFileInput {
    label: string
    value: File | null,
    onChange: Event
}
const UiFilenput = ({ value, onChange, label }: IFileInput) => {
    return (
        <div className='flex flex-col '>
            <p>{label}</p>
            <input type='file' value={value} onChange={onChange} />

        </div>
    )
}

export default UiFilenput
