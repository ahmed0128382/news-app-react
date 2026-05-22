// Custom hook = like ViewModel in Android / ObservableObject in iOS
// Holds state + logic — keeps components clean

import { useState, useEffect, useCallback } from "react"
import newsApi from "../api/newsApi"

const useNews = () => {

    // useState = like @State in SwiftUI / mutableStateOf in Compose
    const [articles, setArticles] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)
    const [selectedCategory, setSelectedCategory] = useState("general")
    const [page, setPage] = useState(1)
    const [isLoadingMore, setIsLoadingMore] = useState(false)

    const categories = [
        "General", "Technology", "Sports",
        "Business", "Entertainment", "Health", "Science"
    ]

    // fetchNews — like fetchNews() in ViewModel
    const fetchNews = useCallback(async (category = selectedCategory) => {
        setIsLoading(true)
        setError(null)
        setPage(1)

        try {
            const result = await newsApi.getTopHeadlines(category.toLowerCase())
            setArticles(result)
        } catch (err) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }, [selectedCategory])

    // Load more — pagination
    const loadMore = async () => {
        if (isLoadingMore) return
        setIsLoadingMore(true)

        try {
            const nextPage = page + 1
            const more = await newsApi.getTopHeadlines(selectedCategory.toLowerCase(), nextPage)
            setArticles(prev => [...prev, ...more])   // append to existing
            setPage(nextPage)
        } catch (err) {
            console.error(err)
        } finally {
            setIsLoadingMore(false)
        }
    }

    // selectCategory
    const selectCategory = (category) => {
        setSelectedCategory(category.toLowerCase())
        fetchNews(category.toLowerCase())
    }

    // useEffect = like LaunchedEffect(Unit) / onAppear
    // runs once when component mounts
    useEffect(() => {
        fetchNews()
    }, [])    // [] = run only once

    return {
        articles,
        isLoading,
        error,
        selectedCategory,
        categories,
        isLoadingMore,
        fetchNews,
        loadMore,
        selectCategory
    }
}

export default useNews