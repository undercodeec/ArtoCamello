import { Camera } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';

export function ClientAvatar({ src, className = 'h-10 w-10' }: { src?: string | null; className?: string }) {
  return (
    <Avatar className={`${className} shrink-0 border border-gray-200 bg-white`}>
      {src && <AvatarImage src={src} alt="Foto de perfil del cliente" />}
      <AvatarFallback className="bg-white text-gray-400" aria-label="Cliente sin foto de perfil">
        <Camera className="h-5 w-5" aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  );
}
