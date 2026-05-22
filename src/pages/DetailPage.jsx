// Like DetailScreen.kt or DetailView.swift

import { useLocation, useNavigate } from "react-router-dom"

const formatDate = (isoDate) => {
    return new Date(isoDate).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric"
    })
}

const DetailPage = () => {

    // useLocation = get data passed from navigation
    const { state } = useLocation()
    const navigate = useNavigate()
    const article = state?.article

    if (!article) {
        return <p>Article not found</p>
    }

    return (
        <div style={styles.container}>

            {/* Back button */}
            <button style={styles.backButton} onClick={() => navigate(-1)}>
                ← Back
            </button>

            {/* Hero image */}
            {article.urlToImage && (
                <img
                    src={article.urlToImage}
                    alt={article.title}
                    style={styles.heroImage}
                />
            )}

            <div style={styles.content}>

                {/* Source + date */}
                <div style={styles.meta}>
                    <span style={styles.source}>{article.source?.name}</span>
                    <span style={styles.date}>{formatDate(article.publishedAt)}</span>
                </div>

                {/* Title */}
                <h1 style={styles.title}>{article.title}</h1>

                {/* Author */}
                {article.author && (
                    <p style={styles.author}>By {article.author}</p>
                )}

                <hr style={styles.divider} />

                {/* Description */}
                {article.description && (
                    <p style={styles.description}>{article.description}</p>
                )}

                {/* Content */}
                {article.content && (
                    <p style={styles.bodyText}>
                        {article.content.replace(/\[\+\d+ chars\]/, "...")}
                    </p>
                )}

                {/* Read Full Article button — opens in new tab */}
                <a
                    href={article.url}
                    target="_blank"           // open in new tab
                    rel="noopener noreferrer"
                    style={styles.readButton}
                >
                    Read Full Article
                </a>

            </div>
        </div>
    )
}

const styles = {
    container: {
        maxWidth: "800px",
        margin: "0 auto"
    },
    backButton: {
        margin: "16px",
        padding: "8px 16px",
        backgroundColor: "transparent",
        border: "1px solid #ddd",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px"
    },
    heroImage: {
        width: "100%",
        height: "300px",
        objectFit: "cover"
    },
    content: {
        padding: "24px"
    },
    meta: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "12px"
    },
    source: {
        color: "#1a73e8",
        fontWeight: "700",
        fontSize: "13px"
    },
    date: {
        color: "#888",
        fontSize: "13px"
    },
    title: {
        fontSize: "26px",
        fontWeight: "700",
        lineHeight: "1.3",
        marginBottom: "8px"
    },
    author: {
        color: "#666",
        fontSize: "14px",
        marginBottom: "16px"
    },
    divider: {
        border: "none",
        borderTop: "1px solid #eee",
        margin: "16px 0"
    },
    description: {
        fontSize: "16px",
        lineHeight: "1.6",
        marginBottom: "12px"
    },
    bodyText: {
        fontSize: "15px",
        color: "#555",
        lineHeight: "1.7"
    },
    readButton: {
        display: "block",
        textAlign: "center",
        marginTop: "24px",
        padding: "14px",
        backgroundColor: "#1a73e8",
        color: "white",
        borderRadius: "12px",
        textDecoration: "none",
        fontWeight: "600",
        fontSize: "16px"
    }
}

export default DetailPage