interface  Props {
    title: string;
    description?: string;
}
export const CustomJumbotron = ({title, description}: Props) => {
    const descriptionDefault = "Ropa minimalista y elegante inspirada en el diseño futurista de Tesla. Calidad premium para un estilo atemporal."
  return (
    <section className="py-10 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-light tracking-tight mb-6">
            {title}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {description || descriptionDefault}
          </p>
        </div>
      </section>
  )
}
