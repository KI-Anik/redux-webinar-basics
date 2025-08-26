export default function Button({ children, type, handler }) {

    return (
        <div
            onClick={handler}
            className={`px-3 py-2 text-white rounded cursor-pointer
        ${type === 'danger' ? 'bg-red-500' : 'bg-blue-500'}`}>
            {children}
        </div>
    )
}