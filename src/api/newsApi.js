// Like NewsAPIService.swift or Retrofit in Android
// Uses built-in fetch — no library needed

import config from "../config"

const newsApi = {

    // GET top headlines
    getTopHeadlines: async (category = "general", page = 1) => {
        const url = `${config.baseUrl}/top-headlines?` +
            `country=us&` +
            `category=${category}&` +
            `page=${page}&` +
            `pageSize=20&` +
            `apiKey=${config.apiKey}`

        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`)
        }

        const data = await response.json()

        // Filter removed articles — same as Android/iOS
        return data.articles.filter(a => a.title !== "[Removed]")
    },

    // Search articles
    searchNews: async (query, page = 1) => {
        const url = `${config.baseUrl}/everything?` +
            `q=${encodeURIComponent(query)}&` +
            `page=${page}&` +
            `pageSize=20&` +
            `apiKey=${config.apiKey}`

        const response = await fetch(url)
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`)

        const data = await response.json()
        return data.articles.filter(a => a.title !== "[Removed]")
    }
}

export default newsApi