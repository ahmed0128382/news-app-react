const Navbar = () => {
    return (
        <nav style={styles.nav}>
            <span style={styles.logo}>📰 NewsApp</span>
        </nav>
    )
}

const styles = {
    nav: {
        backgroundColor: "#1a73e8",
        padding: "16px 24px",
        position: "sticky",    // stays at top when scrolling
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    },
    logo: {
        color: "white",
        fontSize: "20px",
        fontWeight: "700"
    }
}

export default Navbar