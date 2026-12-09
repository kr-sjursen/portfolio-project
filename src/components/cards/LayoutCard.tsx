interface LayoutCardProps {
  id?: string;
  className?: string;
  labelledby?: string;
  children?: React.ReactNode;
}

export function LayoutCard({ id, className, labelledby, children }: LayoutCardProps) {

  // TODO: Add support for different heading levels
  return (
  <section
    className={`
      flex flex-col gap-6 max-w-300
      mx-auto mb-8 px-10 py-8
      ${className || ''}
    `}
    id={id}
    aria-labelledby={labelledby}
  >
    {children}
  </section>
  )
}
