// Bloc de contenu d'une page. Plus de fondu au défilement : le contenu est là tout de suite.
export default function Reveal({ children, as: Tag = 'div', className = '' }) {
  return <Tag className={className || undefined}>{children}</Tag>
}
