const CategoryChips = ({ categories, selected, onSelect }) => {
    return (
        <div style={styles.container}>
            {categories.map(category => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    style={{
                        ...styles.chip,
                        backgroundColor:
                            selected.toLowerCase() === category.toLowerCase()
                                ? "#1a73e8"
                                : "#f1f3f4",
                        color:
                            selected.toLowerCase() === category.toLowerCase()
                                ? "white"
                                : "#333"
                    }}
                >
                    {category}
                </button>
            ))}
        </div>
    )
}

const styles = {
    container: {
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        padding: "12px 16px",
        overflowX: "auto",      // horizontal scroll like ScrollView(.horizontal)
        scrollbarWidth: "none"  // hide scrollbar
    },
    chip: {
        padding: "6px 16px",
        borderRadius: "20px",
        border: "none",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "500",
        whiteSpace: "nowrap"    // don't wrap text
    }
}

export default CategoryChips