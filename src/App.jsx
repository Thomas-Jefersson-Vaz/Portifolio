import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import {
  Globe, Lock, KeyRound, Server, Shield, Activity,
  Github, Linkedin, Mail, Languages,
  ArrowUpRight, House, Cloud, Router,
} from 'lucide-react';
import { translations } from './translations';
import { cn } from './lib/cn';

// Brand marks drawn in the muted text color so the stack reads as one set
const MARK = 'a3a9b8';
const STACK = {
  base: [['Linux', 'linux'], ['Docker', 'docker'], ['Portainer', 'portainer'], ['Git', 'git'], ['Node.js', 'nodedotjs']],
  network: [['MikroTik', 'mikrotik'], ['WireGuard', 'wireguard'], ['Cloudflare', 'cloudflare'], ['AdGuard Home', 'adguard'], ['Nginx Proxy Manager', 'nginxproxymanager']],
  identity: [['Authentik', 'authentik'], ['Vaultwarden', 'vaultwarden']],
  monitoring: [['Zabbix'], ['Grafana', 'grafana'], ['Uptime Kuma', 'uptimekuma']], // Zabbix has no Simple Icons mark
  automation: [['n8n', 'n8n']],
  data: [['PostgreSQL', 'postgresql'], ['MySQL', 'mysql'], ['Redis', 'redis']],
  media: [['Jellyfin', 'jellyfin'], ['Sonarr', 'sonarr'], ['Radarr', 'radarr']],
};

// What each server runs, as shown in the hero diagram
const HOME_RUNS = 'Jellyfin, n8n, Vaultwarden, AdGuard';
const CLOUD_RUNS = 'Authentik, Zabbix, Grafana, Uptime Kuma';

const NAV_LINKS = ['skills', 'stack', 'projects', 'contact'];

const EMAIL = 'contato@thomasjeferssonvaz.dev.br';
const GITHUB = 'https://github.com/Thomas-Jefersson-Vaz';
const LINKEDIN = 'https://www.linkedin.com/in/thomas-jefersson-vaz/';
const STATUS_PROBE = 'https://auth.mikrolabs.dev/static/dist/assets/icons/icon.png';
const DOMAINS = ['mikrolabs.dev', 'thomasjeferssonvaz.dev.br'];

const EASE = [0.22, 1, 0.36, 1];

// ─────────────────────────────────────────────────────────────────────────────

const App = () => {
  const [lang, setLang] = useState('pt');
  const t = translations[lang];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis();
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'; }, [lang]);

  return (
    <div className="min-h-screen overflow-x-clip">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink-900/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="text-[15px] font-medium text-fg">Thomas Jefersson Vaz</a>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(id => (
              <a key={id} href={`#${id}`} className="rounded-lg px-3 py-1.5 text-sm text-fg-2 transition-colors duration-150 hover:bg-ink-850 hover:text-fg">
                {t.nav[id]}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setLang(l => (l === 'pt' ? 'en' : 'pt'))}
            aria-label={t.toggleLang}
            className="flex h-8 items-center gap-2 rounded-lg border border-line px-3 text-sm text-fg-2 transition-colors duration-150 hover:border-line-strong hover:text-fg active:scale-[0.98]"
          >
            <Languages size={16} strokeWidth={1.5} />
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        <Hero t={t} />

        <section id="skills" className="pt-8">
          <Skills t={t} />
        </section>

        <section id="stack" className="pt-24">
          <SectionTitle>{t.stack}</SectionTitle>
          <dl className="mt-8">
            {Object.entries(STACK).map(([group, tools]) => (
              <div key={group} className="grid gap-x-8 gap-y-3 border-t border-line py-4 sm:grid-cols-[176px_1fr]">
                <dt className="text-sm text-fg-3">{t.stackGroups[group]}</dt>
                <dd className="flex flex-wrap gap-x-6 gap-y-2">
                  {tools.map(([name, slug]) => (
                    <span key={name} className="flex items-center gap-2 text-sm text-fg">
                      {slug
                        ? <img src={`https://cdn.simpleicons.org/${slug}/${MARK}`} alt="" width="16" height="16" loading="lazy" />
                        : <Activity size={16} strokeWidth={1.5} className="text-fg-2" />}
                      {name}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className="pt-24">
          <SectionTitle>{t.projects}</SectionTitle>
          <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
            {t.projectList.map(project => <ProjectRow key={project.title} project={project} />)}
          </ul>
        </section>

        <section id="contact" className="py-24">
          <Contact t={t} />
        </section>
      </main>

      <Footer />
    </div>
  );
};

// ─── LIVE STATUS ─────────────────────────────────────────────────────────────
// Authentik runs on the VPS and is public. Its icon is loaded as an image because its
// health endpoint sends no CORS headers, and an error page fails to load as an image.
const probeVps = () => new Promise(resolve => {
  const img = new Image();
  img.onload = () => resolve('up');
  // Could be down, geo-blocked or offline, so don't claim an outage
  img.onerror = () => resolve('unknown');
  img.src = `${STATUS_PROBE}?t=${Date.now()}`; // skips the browser and Cloudflare caches
});

// Written by docker/40-ping-home.sh, which pings home from the VPS over WireGuard
const probeHome = async () => {
  try {
    const res = await fetch(`/home-status.txt?t=${Date.now()}`, { cache: 'no-store' });
    const text = res.ok ? (await res.text()).trim() : '';
    return ['up', 'down'].includes(text) ? text : 'unknown';
  } catch {
    return 'unknown';
  }
};

const useStatus = (probe) => {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    let active = true;
    const run = async () => {
      const next = await probe();
      if (active) setStatus(next);
    };
    run();
    const interval = setInterval(run, 60_000);
    return () => { active = false; clearInterval(interval); };
  }, [probe]);

  return status;
};

const Led = ({ status, className }) => (
  <span
    aria-hidden="true"
    className={cn(
      'inline-block size-2 shrink-0 rounded-full',
      status === 'up' ? 'bg-led' : status === 'down' ? 'bg-down' : 'bg-fg-3',
      className,
    )}
  />
);

// ─── HERO ────────────────────────────────────────────────────────────────────
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: EASE, delay },
});

const Hero = ({ t }) => (
  <section className="grid items-center gap-12 pb-16 pt-28 md:pt-32 lg:min-h-[calc(100svh-48px)] lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pb-12">
    <motion.div {...rise()}>
      <img
        src="https://github.com/Thomas-Jefersson-Vaz.png"
        alt="Thomas Jefersson Vaz"
        width="56"
        height="56"
        className="size-14 rounded-full border border-line object-cover"
      />
      <h1 className="mt-8 text-balance text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-fg md:text-[60px] md:tracking-[-0.03em]">
        {t.role}
      </h1>
      <p className="mt-6 max-w-[36rem] text-lg leading-[1.6] text-fg-2">{t.about}</p>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}`} className="btn-primary">
          <Mail size={16} strokeWidth={1.5} />
          {t.cta.email}
        </a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <Github size={16} strokeWidth={1.5} />
          {t.cta.github}
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <Linkedin size={16} strokeWidth={1.5} />
          {t.cta.linkedin}
        </a>
      </div>
    </motion.div>

    <motion.div {...rise(0.06)}>
      <Topology t={t} />
    </motion.div>
  </section>
);

// ─── TOPOLOGY: the one rich moment, drawn from the real setup ────────────────
const Topology = ({ t }) => {
  const vps = useStatus(probeVps);
  const home = useStatus(probeHome);

  return (
    <figure className="rounded-2xl border border-line bg-ink-850 p-5 md:p-6">
      <figcaption className="text-sm text-fg-2">{t.topology.title}</figcaption>

      <div className="mt-6">
        <Node icon={Shield} label="Cloudflare" meta={t.topology.edge}>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {DOMAINS.map(d => (
              <a key={d} href={`https://${d}`} target="_blank" rel="noopener noreferrer" className="font-mono text-[13px] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-led">
                {d}
              </a>
            ))}
          </div>
        </Node>

        <div className="grid sm:grid-cols-[1fr_32px_1fr]">
          <Wire label="Cloudflare Tunnel" />
          <Wire live={vps === 'up'} label="Cloudflare Tunnel" className="hidden sm:col-start-3 sm:flex" />

          <Node icon={House} label={t.topology.home} meta={t.status[home]} led={home}>
            <p className="mb-2 flex items-center gap-2 text-xs text-fg-3">
              <Router size={14} strokeWidth={1.5} />
              {t.items.mikrotik}
            </p>
            <Specs lines={[t.items.os, 'i3-10100', t.items.ram]} />
            <Runs>{HOME_RUNS}</Runs>
          </Node>

          <div className="hidden items-center sm:flex" aria-hidden="true">
            <span className={cn('h-px w-full', home === 'up' ? 'bg-led' : 'bg-line-strong')} />
          </div>
          <Wire live={home === 'up'} label={t.topology.mesh} className="sm:hidden" />

          <Node icon={Cloud} label={t.topology.cloud} meta={t.status[vps]} led={vps}>
            <p className="mb-2 flex items-center gap-2 text-xs text-fg-3">
              <Server size={14} strokeWidth={1.5} />
              VPS
            </p>
            <Specs lines={[t.items.vps.os, t.items.vps.cpu, t.items.vps.ram]} />
            <Runs>{CLOUD_RUNS}</Runs>
          </Node>
        </div>

        <p className="mt-3 hidden text-center font-mono text-xs text-fg-3 sm:block">{t.topology.mesh}</p>
      </div>
    </figure>
  );
};

const Node = ({ icon: Icon, label, meta, led, children }) => (
  <div className="rounded-xl border border-line bg-ink-900 p-4">
    <div className="mb-3 flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-sm text-fg">
        <Icon size={16} strokeWidth={1.5} className="text-fg-3" />
        {label}
      </span>
      {meta && (
        <span className="flex items-center gap-2 text-xs text-fg-3">
          {led && <Led status={led} />}
          {meta}
        </span>
      )}
    </div>
    {children}
  </div>
);

const Specs = ({ lines }) => (
  <ul className="space-y-1 font-mono text-xs leading-5 text-fg-2">
    {lines.map(l => <li key={l}>{l}</li>)}
  </ul>
);

const Runs = ({ children }) => (
  <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-fg-2">{children}</p>
);

// A link between two nodes; lit only when a status check went through it
const Wire = ({ live, label, className }) => (
  <div className={cn('flex h-12 items-center gap-3 pl-6', className)}>
    <span className={cn('h-full w-px', live ? 'bg-led' : 'bg-line-strong')} aria-hidden="true" />
    <span className="font-mono text-xs text-fg-3">{label}</span>
  </div>
);

// ─── SKILLS ──────────────────────────────────────────────────────────────────
const Skills = ({ t }) => {
  const sheet = (name, items) => (
    <div>
      <h3 className="text-sm text-fg-2">{name}</h3>
      <dl className="mt-3">
        {['os', 'cpu', 'ram', 'disk', 'band'].map(k => (
          <div key={k} className="grid grid-cols-[96px_1fr] gap-4 border-t border-line py-2.5">
            <dt className="text-sm text-fg-3">{t.specs[k]}</dt>
            <dd className="font-mono text-[13px] leading-5 text-fg">{items[k]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );

  const network = [
    [Router, t.items.mikrotik], [Lock, t.items.vpn], [Shield, t.items.tunnel],
    [Globe, t.items.dns], [KeyRound, t.items.auth], [Activity, t.items.snmp],
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <Panel title={t.skills.infra}>
        <div className="grid gap-8 sm:grid-cols-2">
          {sheet('Homelab', t.items)}
          {sheet('Oracle VPS', t.items.vps)}
        </div>
      </Panel>

      <Panel title={t.skills.network}>
        <ul>
          {network.map(([Icon, text]) => (
            <li key={text} className="flex h-11 items-center gap-2.5 border-t border-line text-sm text-fg">
              <Icon size={16} strokeWidth={1.5} className="shrink-0 text-fg-3" />
              {text}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
};

// ─── PROJECTS ────────────────────────────────────────────────────────────────
const ProjectRow = ({ project }) => {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-medium text-fg">{project.title}</h3>
        {project.href && (
          <ArrowUpRight size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-fg-3 transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-led" />
        )}
      </div>
      <p className="mt-2 max-w-[60ch] text-sm leading-[1.6] text-fg-2">{project.desc}</p>
      <p className="mt-3 font-mono text-xs text-fg-3">{project.tags.join(' · ')}</p>
    </>
  );

  return (
    <li className="border-t border-line">
      {project.href ? (
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="group block py-6">
          {body}
        </a>
      ) : (
        <div className="py-6">{body}</div>
      )}
    </li>
  );
};

// ─── CONTACT ─────────────────────────────────────────────────────────────────
const Contact = ({ t }) => (
  <div className="flex flex-col gap-8 rounded-2xl border border-line bg-ink-850 p-8 md:flex-row md:items-center md:justify-between md:p-10">
    <div>
      <SectionTitle>{t.contactTitle}</SectionTitle>
      <p className="mt-3 max-w-md leading-[1.6] text-fg-2">{t.contactText}</p>
      <p className="mt-4 break-all font-mono text-[13px] text-fg-3">{EMAIL}</p>
    </div>
    <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
      <a href={`mailto:${EMAIL}`} className="btn-primary">
        <Mail size={16} strokeWidth={1.5} />
        {t.cta.email}
      </a>
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-secondary">
        <Linkedin size={16} strokeWidth={1.5} />
        {t.cta.linkedin}
      </a>
    </div>
  </div>
);

// ─── FOOTER ──────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer className="border-t border-line">
    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-fg-3 md:flex-row md:items-center">
      <span>© {new Date().getFullYear()} Thomas Jefersson Vaz · {DOMAINS.join(' · ')}</span>
      <div className="flex items-center gap-1">
        {[[Github, GITHUB, 'GitHub'], [Linkedin, LINKEDIN, 'LinkedIn'], [Mail, `mailto:${EMAIL}`, 'Email']].map(([Icon, href, label]) => (
          <a
            key={label}
            href={href}
            {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
            aria-label={label}
            className="grid size-9 place-items-center rounded-lg transition-colors duration-150 hover:bg-ink-850 hover:text-fg"
          >
            <Icon size={16} strokeWidth={1.5} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

// ─── SHARED ──────────────────────────────────────────────────────────────────
const SectionTitle = ({ children }) => (
  <h2 className="text-2xl font-medium tracking-[-0.01em] text-fg">{children}</h2>
);

const Panel = ({ title, children }) => (
  <div className="rounded-2xl border border-line bg-ink-850 p-6">
    <h2 className="mb-5 text-base font-medium text-fg">{title}</h2>
    {children}
  </div>
);

export default App;
