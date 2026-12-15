import axios, { AxiosInstance } from "axios"

const pollinationsBaseUrl = "https://gen.pollinations.ai/"

const instance: AxiosInstance = axios.create({
    baseURL: pollinationsBaseUrl,
    headers: {
        "Content-Type": "application/json",
    },
})

export default instance
