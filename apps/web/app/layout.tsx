import './globals.css';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { WhatsappQRModal } from '../components/whatsapp/WhatsappQRModal';

export const metadata = {
  title: 'CRM Jurídico',
  description: 'Atendimento jurídico com WhatsApp e automações',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen">
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Header />
            <main className="p-4 overflow-auto h-[calc(100vh-64px)]">{children}</main>
          </div>
        </div>
        <WhatsappQRModal />
      </body>
    </html>
  );
}
