import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Abatômetro — Contador em Tempo Real',
  description: 'Animais abatidos no mundo desde 1º de janeiro de 2026. Dados FAOSTAT 2024 + SOFIA 2026.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
