import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Contador de Dias | Calcule datas importantes',
  description: 'Descubra quantos dias faltam para o Natal, Ano Novo, Páscoa ou qualquer data especial.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}