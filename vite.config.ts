import {defineConfig} from 'vite'

export default defineConfig({
    base:
    process.env.NODE_ENV === "production" && process.env.GITHUB_REPOSITORY
    ? `/${process.env.GITHUB_REPOSITORY.split("/")[1]}/`
    : "/",
})