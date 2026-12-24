import {
  ShieldCheck,
  Database,
  Cpu,
  Globe,
  Layers,
  Terminal,
  Sparkles,
} from 'lucide-react';

const getVisualTheme = (project) => {
  const stack = (project.techStack || []).map((t) => t.toLowerCase());
  const name = (project.name || '').toLowerCase();

  if (name.includes('fraud') || stack.includes('scikit-learn')) {
    return {
      gradient: 'from-violet-600/30 via-fuchsia-600/15 to-cyan-500/20',
      Icon: ShieldCheck,
      label: 'Full-Stack ML',
    };
  }
  if (
    stack.includes('duckdb') ||
    stack.includes('sqlalchemy') ||
    name.includes('pipeline') ||
    name.includes('flight')
  ) {
    return {
      gradient: 'from-cyan-500/30 via-sky-600/15 to-indigo-600/20',
      Icon: Database,
      label: 'Data Engineering',
    };
  }
  if (stack.includes('esp32') || stack.includes('mediapipe') || stack.includes('opencv')) {
    return {
      gradient: 'from-pink-500/30 via-purple-600/15 to-cyan-500/20',
      Icon: Cpu,
      label: 'Vision & IoT',
    };
  }
  if (stack.includes('c') || name.includes('seat')) {
    return {
      gradient: 'from-slate-500/30 via-zinc-700/20 to-indigo-600/20',
      Icon: Terminal,
      label: 'Systems Utility',
    };
  }
  if (stack.includes('react') || stack.includes('html') || stack.includes('bootstrap')) {
    return {
      gradient: 'from-indigo-500/30 via-primary/15 to-cyan-500/20',
      Icon: Globe,
      label: 'Web Application',
    };
  }
  if (stack.includes('fastapi') || stack.includes('flask') || stack.includes('django')) {
    return {
      gradient: 'from-emerald-500/25 via-cyan-600/15 to-primary/20',
      Icon: Layers,
      label: 'Full-Stack API',
    };
  }
  return {
    gradient: 'from-primary/25 via-accent-cyan/15 to-accent-pink/15',
    Icon: Sparkles,
    label: 'Software Project',
  };
};

export const ProjectMedia = ({ project, className = 'h-44' }) => {
  const { gradient, Icon, label } = getVisualTheme(project);
  const displayName = project.shortName || project.name;

  if (project.image) {
    return (
      <div className={`relative w-full overflow-hidden bg-background-tertiary ${className}`}>
        <img
          src={project.image}
          alt={`${displayName} preview`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background-secondary/80 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${gradient} border-b border-white/10 flex flex-col justify-between p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div className="relative flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-background/55 border border-white/15 text-white/90">
          <Icon size={12} aria-hidden="true" className="text-accent-cyanLight" />
          {label}
        </span>
        {project.featured && (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-primary/25 border border-primary/50 text-white">
            Featured
          </span>
        )}
      </div>

      <div className="relative flex items-end justify-between gap-3">
        <span className="text-lg sm:text-xl font-bold tracking-tight text-white/95 line-clamp-2">
          {displayName}
        </span>
        <Icon
          size={40}
          aria-hidden="true"
          className="text-white/15 shrink-0 group-hover:text-white/25 group-hover:scale-110 transition-all duration-300"
        />
      </div>
    </div>
  );
};
