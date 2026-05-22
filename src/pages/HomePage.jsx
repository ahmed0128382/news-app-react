// Like HomeScreen.kt or HomeView.swift

import { useEffect, useRef } from "react"
import useNews from "../hooks/useNews"
import ArticleCard from "../components/ArticleCard"
import CategoryChips from "../components/CategoryChips"
import ErrorView from "../components/ErrorView"
import Navbar from "../components/Navbar"

const HomePage = () => {

    // useNews = like viewModel in Android / @StateObject in iOS
    const {
        articles,
        isLoading,
        error,
        selectedCategory,
        categories,
        isLoadingMore,
        fetchNews,
        loadMore,
        selectCategory
    } = useNews()

    // Pagination — detect scroll to bottom
    // Like derivedStateOf in Compose
    const handleScroll = () => {
        const bottom =
            window.innerHeight + window.scrollY >= document.body.offsetHeight - 300
        if (bottom) loadMore()
    }

    useEffect(() => {
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)  // cleanup
    }, [articles, isLoadingMore])

    return (
        <div>
            <Navbar />

            <div style={styles.container}>

                {/* Category chips */}
                <CategoryChips
                    categories={categories}
                    selected={selectedCategory}
                    onSelect={selectCategory}
                />

                {/* Loading state */}
                {isLoading && (
                    <div style={styles.center}>
                        <div style={styles.spinner} />
                    </div>
                )}

                {/* Error state */}
                {error && !isLoading && (
                    <ErrorView
                        message={error}
                        onRetry={fetchNews}
                    />
                )}

                {/* Articles list */}
                {!isLoading && !error && (
                    <div style={styles.list}>
                        {articles.map(article => (
                            // key = unique identifier — like Identifiable in Swift
                            <ArticleCard key={article.url} article={article} />
                        ))}
                    </div>
                )}

                {/* Load more spinner */}
                {isLoadingMore && (
                    <div style={styles.center}>
                        <div style={styles.spinner} />
                    </div>
                )}

            </div>
        </div>
    )
}

const styles = {
    container: {
        maxWidth: "800px",
        margin: "0 auto",
        padding: "16px"
    },
    list: {
        display: "flex",
        flexDirection: "column",
        gap: "0px"
    },
    center: {
        display: "flex",
        justifyContent: "center",
        padding: "32px"
    },
    spinner: {
        width: "40px",
        height: "40px",
        border: "4px solid #f3f3f3",
        borderTop: "4px solid #1a73e8",
        borderRadius: "50%",
        animation: "spin 1s linear infinite"
    }
}

export default HomePage