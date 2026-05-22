import { useNavigate } from "react-router-dom"

// Format ISO date → readable
const formatDate = (isoDate) => {
    return new Date(isoDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    })
}

const ArticleCard = ({ article }) => {
    const navigate = useNavigate()   // like navController in Android

    const handleClick = () => {
        // Pass article via navigation state — like NavGraph passing data
        navigate(`/detail`, { state: { article } })
    }

    return (
        <div style={styles.card} onClick={handleClick}>

            {/* Article image */}
            {article.urlToImage && (
                <img
                    src={article.urlToImage}
                    alt={article.title}
                    style={styles.image}
                    onError={(e) => e.target.style.display = "none"}  // hide if broken
                />
            )}

            <div style={styles.content}>
                {/* Source name */}
                <span style={styles.source}>
                    {article.source?.name?.toUpperCase()}
                </span>

                {/* Title */}
                <h3 style={styles.title}>{article.title}</h3>

                {/* Date */}
                <span style={styles.date}>
                    {formatDate(article.publishedAt)}
                </span>
            </div>
        </div>
    )
}

const styles = {
    card: {
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.2s",
        marginBottom: "16px"
    },
    image: {
        width: "100%",
        height: "200px",
        objectFit: "cover"     // like ContentScale.Crop
    },
    content: {
        padding: "12px"
    },
    source: {
        fontSize: "11px",
        fontWeight: "700",
        color: "#1a73e8",
        letterSpacing: "0.5px"
    },
    title: {
        fontSize: "16px",
        fontWeight: "600",
        margin: "6px 0",
        display: "-webkit-box",
        WebkitLineClamp: 2,           // maxLines: 2
        WebkitBoxOrient: "vertical",
        overflow: "hidden"
    },
    date: {
        fontSize: "12px",
        color: "#888"
    }
}

export default ArticleCard