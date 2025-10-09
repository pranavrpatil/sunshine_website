const ItemList = ({ title, onClick, isSelected }) => {
    return (
        <div
            className={`p-2 text-[#b0b0b0] hover:text-[#ffd149] cursor-pointer ${isSelected ? 'bg-[#ffd149] hover:text-black text-black' : ''}`}
            onClick={onClick} // Trigger the onClick passed from parent component
        >
            {title}
        </div>
    );
}

export default ItemList;
