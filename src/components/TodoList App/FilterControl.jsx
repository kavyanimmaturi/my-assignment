import "./Todos.css";
const FilterControl = ({ filter, setFilter }) => {
    return (
        <div className='filters-cont'>
            <button
                className={filter === "All" ? "active" : ""}
                onClick={() => setFilter("All")}>
                All
            </button>

            <button
                className={filter === "Active" ? "active" : ""}
                onClick={() => setFilter("Active")}>
                Active
            </button>
            <button
                className={filter === "Completed" ? "active" : ""}
                onClick={() => setFilter("Completed")}>
                Completed
            </button>
        </div>
    )
}

export default FilterControl
