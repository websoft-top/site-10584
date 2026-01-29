export type NavItem = {
    key: string
    label: string
    to: string
}

export const mainNav: NavItem[] = [
    {key: 'home', label: '首页', to: '/'},
    {key: 'products', label: '经营范围', to: '/products'},
    {key: 'join', label: '招商加盟', to: '/join'},
    {key: 'contact', label: '联系我们', to: '/contact'}
]
