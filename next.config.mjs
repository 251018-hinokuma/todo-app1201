
/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === 'true'

const nextConfig = {
  // GitHub Pages向けに静的ファイルを書き出す
  output: isGithubPages ? 'export' : undefined,

  // GitHubのリポジトリ名
  basePath: isGithubPages ? '/todo-app1201' : '',

  trailingSlash: isGithubPages,

  images: {
    unoptimized: isGithubPages,
  },
}

export default nextConfig
