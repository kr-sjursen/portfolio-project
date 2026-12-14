type Props = {
  id?: string,
  title: string | React.ReactNode,
  subtitle: string | React.ReactNode,
  number: number,
  className?: string,
};

export function HeadingSubheading({id, title, subtitle, number, className}: Props) {
  return (
    <div className={`
      flex flex-col gap-4 w-full
      ${className}
    `}>
      <h2
        id={id}
        className='
          flex flex-col
          text-5xl
        '
      >
        {title}
      </h2>
      <p className='
        order-first text-md font-mono text-lg
        text-portfolio-accent *:hover:text-portfolio-accent-light
      '>
        <span aria-hidden='true'>0{number} / </span>{subtitle}
    </p>
  </div>
  )
}