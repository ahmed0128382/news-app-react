

const ErrorView = ({ message, onRetry }) => {
    return (
        <div style={styles.container}>
            <span style={styles.icon}>⚠️</span>
            <h3 style={styles.title}>Something went wrong</h3>
            <p style={styles.message}>{message}</p>
            <button style={styles.button} onClick={onRetry}>
                Retry
            </button>
        </div>
    )
}

const styles = {
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        gap: "16px"
    },
    icon: { fontSize: "60px" },
    title: { fontSize: "20px", fontWeight: "bold" },
    message: { color: "#666", textAlign: "center" },
    button: {
        padding: "10px 24px",
        backgroundColor: "#1a73e8",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px"
    }
}

export default ErrorView