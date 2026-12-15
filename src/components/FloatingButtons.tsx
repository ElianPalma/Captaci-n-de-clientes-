import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../config/siteConfig';

export default function FloatingButtons() {
  return (
    <a href={whatsappUrl('Hola Elian, quiero información sobre una web.')} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg">
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
