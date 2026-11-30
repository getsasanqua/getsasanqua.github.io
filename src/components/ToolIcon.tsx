import {
  CalendarClock,
  Clock,
  Eraser,
  Fingerprint,
  GitCompareArrows,
  Hash,
  KeyRound,
  QrCode,
  Regex,
} from 'lucide-react';

interface ToolIconProps {
  id: string;
  className?: string;
}

export function ToolIcon({ id, className = 'h-4 w-4' }: ToolIconProps) {
  switch (id) {
    case 'uuid':
      return <Fingerprint className={className} strokeWidth={1.75} />;
    case 'hash':
      return <Hash className={className} strokeWidth={1.75} />;
    case 'password':
      return <KeyRound className={className} strokeWidth={1.75} />;
    case 'qr':
      return <QrCode className={className} strokeWidth={1.75} />;
    case 'regex':
      return <Regex className={className} strokeWidth={1.75} />;
    case 'diff':
      return <GitCompareArrows className={className} strokeWidth={1.75} />;
    case 'timestamp':
      return <Clock className={className} strokeWidth={1.75} />;
    case 'cron':
      return <CalendarClock className={className} strokeWidth={1.75} />;
    case 'cleaner':
      return <Eraser className={className} strokeWidth={1.75} />;
    default:
      return <Hash className={className} strokeWidth={1.75} />;
  }
}
