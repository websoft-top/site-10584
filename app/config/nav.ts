export type NavItem = {
    key: string
    label: string
    to: string
}

export const mainNav: NavItem[] = [
    {key: 'home', label: '首页', to: '/'},
    {key: 'products', label: '产品矩阵', to: '/products'},
    {key: 'platform', label: '平台能力', to: '/platform'},
    {key: 'market', label: '模板/插件市场', to: '/market'},
    {key: 'deploy', label: '部署方案', to: '/deploy'},
    {key: 'flow', label: '开通流程', to: '/flow'},
    {key: 'contact', label: '联系我们', to: '/contact'}
]
