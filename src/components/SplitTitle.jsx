// Titre de section, affiché tel quel.
export default function SplitTitle({ children, as: Tag = 'h2', className = '' }) {
  return <Tag className={className || undefined}>{children}</Tag>
}
