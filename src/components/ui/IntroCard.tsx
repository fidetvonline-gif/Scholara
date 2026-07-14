import { Badge } from './Badge';

interface IntroCardProps {
  user: {
    name: string;
    institution: string;
    helpTag?: string;
    learningTag?: string;
    isVerified: boolean;
    avatarUrl?: string;
  };
}

export function IntroCard({ user }: IntroCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-start gap-3">
      <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
        {user.name.substring(0, 2).toUpperCase()}
      </div>
      <div>
        <p className="font-bold flex items-center gap-1">
          {user.name}
          {user.isVerified && <Badge variant="verified">✓</Badge>}
        </p>
        <p className="text-xs text-slate-500 mb-2">{user.institution}</p>
        <div className="flex flex-wrap gap-1">
          {user.helpTag && <Badge variant="default">{user.helpTag}</Badge>}
          {user.learningTag && <Badge variant="outline">{user.learningTag}</Badge>}
        </div>
      </div>
    </div>
  );
}
