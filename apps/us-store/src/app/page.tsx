import { Button } from '@org/design-system';


export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
      }}
    >
      <Button>Comprar</Button>
      <Button variant="secondary">Comprar</Button>
      <Button variant="outline">Comprar</Button>
    </main>
  );
}