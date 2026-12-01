import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="drafting-grid border-b border-rule">
      <Container className="py-24 sm:py-32">
        <p className="font-display text-2xl font-semibold text-signal">Error 404</p>
        <h1 className="mt-2 max-w-2xl font-display text-5xl font-semibold leading-[1.02] sm:text-6xl">
          Esta página no está en el plano
        </h1>
        <p className="mt-4 max-w-xl text-lg text-steel">
          Puede que el enlace esté mal escrito o que la página ya no exista. Desde el inicio encuentras todos los
          servicios.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Ir al inicio</ButtonLink>
          <ButtonLink href="/contacto" variant="outline">
            Pedir cotización
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
