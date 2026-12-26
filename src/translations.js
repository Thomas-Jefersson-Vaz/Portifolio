export const translations = {
    pt: {
        role: "Especialista em TI & Infraestrutura",
        about: "Foco em Administração de Sistemas, Redes e HomeLab. Entusiasta de orquestração via Docker e segurança com MikroTik.",
        skills: {
            infra: "Infraestrutura e Servidores",
            network: "Redes e Conectividade",
            dev: "Desenvolvimento e Automação",
            security: "Segurança e Monitoramento"
        },
        projects: "Projetos de Destaque",
        contact: "Entre em contato",
        toggleLang: "Switch to English",
        specs: { os: "Sistema", cpu: "CPU", ram: "RAM", disk: "Disco", band: "Banda" },
        status: { up: "Online", down: "Fora do ar", checking: "Verificando", unknown: "Indisponível" },
        topology: { title: "Como o homelab está ligado", home: "Casa", cloud: "Oracle Cloud", edge: "DNS, WAF, Access", mesh: "WireGuard site-to-site" },
        stack: "Stack",
        stackGroups: { base: "Base", network: "Rede e borda", identity: "Identidade", monitoring: "Monitoramento", automation: "Automação", data: "Dados", media: "Mídia" },
        nav: { skills: "Habilidades", stack: "Stack", projects: "Projetos", contact: "Contato" },
        cta: { email: "Enviar email", github: "Ver GitHub", linkedin: "Ver LinkedIn" },
        contactTitle: "Contato",
        contactText: "Tem um projeto em mente, uma vaga ou só quer trocar uma ideia sobre infraestrutura? Escreva.",
        items: {
            os: "Debian 12",
            cpu: "i3-10100 · 4C/8T · 4,30 GHz",
            ram: "32 GB",
            disk: "500 GB NVMe + 1 TB HDD",
            band: "800 Mbps",
            mikrotik: "MikroTik hEX (RB750Gr3)",
            vpn: "WireGuard site-to-site",
            tunnel: "Cloudflare Tunnel, WAF, Access",
            dns: "AdGuard Home (DNS)",
            bots: "Discord Bots (JS/Node)",
            ai: "Local LLMs (Ollama)",
            auth: "Authentik (SSO, LDAP)",
            snmp: "Monitoramento SNMP do MikroTik",
            vps: {
                os: "Ubuntu 24.04 (ARM64)",
                cpu: "Ampere A1 · 4 OCPU",
                ram: "24 GB",
                disk: "116 GB",
                band: "4 Gbps"
            }
        },
        projectList: [
            {
                title: "HomeLab Híbrido (Local + Cloud)",
                href: "https://github.com/Thomas-Jefersson-Vaz",
                desc: "Infraestrutura híbrida que une o servidor de casa (i3-10100) à Oracle Cloud por um túnel WireGuard site-to-site, com o MikroTik roteando entre as duas redes.",
                tags: ["WireGuard", "Oracle Cloud", "MikroTik", "Docker"]
            },
            {
                title: "Infraestrutura Pessoal",
                href: "https://thomasjeferssonvaz.dev.br",
                desc: "Ecossistema auto-hospedado em mikrolabs.dev e thomasjeferssonvaz.dev.br, com um Cloudflare Tunnel em cada servidor, WAF e login via Cloudflare Access.",
                tags: ["Cloudflare", "Self-hosted", "WAF", "Access"]
            },
            {
                title: "Media & Automation Stack",
                desc: "Pipeline de entretenimento com Jellyfin, *Arr Stack e qBittorrent/FlareSolverr para automação total de mídia.",
                tags: ["Jellyfin", "*Arr Stack", "Docker", "Automation"]
            },
            {
                title: "Security & Identity Management",
                desc: "Gestão centralizada com Authentik (SSO/LDAP), Vaultwarden para senhas e Portainer/pgAdmin para administração.",
                tags: ["Authentik", "SSO", "Security", "Vaultwarden"]
            },
            {
                title: "Monitoring & Observability",
                desc: "Zabbix com agentes nos dois servidores, painéis no Grafana e Uptime Kuma para disponibilidade. Dashdot para visualização em tempo real.",
                tags: ["Zabbix", "Grafana", "Uptime Kuma", "Dashdot"]
            },
            {
                title: "Automation & Workspaces",
                desc: "Automação com n8n e Evolution API, e desktops no navegador com Kasm Workspaces.",
                tags: ["n8n", "Evolution API", "Kasm", "Automation"]
            },
            {
                title: "MikroTech Radio Bot",
                href: "https://mikrolabs.dev/invite",
                desc: "Bot do Discord para streaming de música sob demanda, com áudio servido pelo NodeLink.",
                tags: ["Discord", "NodeLink", "Music", "Docker"]
            }
        ]
    },
    en: {
        role: "IT & Infrastructure Specialist",
        about: "Focus on System Administration, Networks, and HomeLabs. Enthusiast of Docker orchestration and MikroTik security.",
        skills: {
            infra: "Infrastructure & Servers",
            network: "Networking & Connectivity",
            dev: "Development & Automation",
            security: "Security & Monitoring"
        },
        projects: "Featured Projects",
        contact: "Get in touch",
        toggleLang: "Mudar para Português",
        specs: { os: "OS", cpu: "CPU", ram: "RAM", disk: "Disk", band: "Bandwidth" },
        status: { up: "Online", down: "Down", checking: "Checking", unknown: "Unavailable" },
        topology: { title: "How the homelab is wired", home: "Home", cloud: "Oracle Cloud", edge: "DNS, WAF, Access", mesh: "WireGuard site-to-site" },
        stack: "Stack",
        stackGroups: { base: "Base", network: "Network and edge", identity: "Identity", monitoring: "Monitoring", automation: "Automation", data: "Data", media: "Media" },
        nav: { skills: "Skills", stack: "Stack", projects: "Projects", contact: "Contact" },
        cta: { email: "Send email", github: "View GitHub", linkedin: "View LinkedIn" },
        contactTitle: "Contact",
        contactText: "Have a project in mind, an opportunity, or just want to talk infrastructure? Write to me.",
        items: {
            os: "Debian 12",
            cpu: "i3-10100 · 4C/8T · 4.30 GHz",
            ram: "32 GB",
            disk: "500 GB NVMe + 1 TB HDD",
            band: "800 Mbps",
            mikrotik: "MikroTik hEX (RB750Gr3)",
            vpn: "WireGuard site-to-site",
            tunnel: "Cloudflare Tunnel, WAF, Access",
            dns: "AdGuard Home (DNS)",
            bots: "Discord Bots (JS/Node)",
            ai: "Local LLMs (Ollama)",
            auth: "Authentik (SSO, LDAP)",
            snmp: "SNMP monitoring of the MikroTik",
            vps: {
                os: "Ubuntu 24.04 (ARM64)",
                cpu: "Ampere A1 · 4 OCPU",
                ram: "24 GB",
                disk: "116 GB",
                band: "4 Gbps"
            }
        },
        projectList: [
            {
                title: "Hybrid HomeLab (Local + Cloud)",
                href: "https://github.com/Thomas-Jefersson-Vaz",
                desc: "Hybrid infrastructure joining the home server (i3-10100) to Oracle Cloud over a site-to-site WireGuard tunnel, with the MikroTik routing between the two networks.",
                tags: ["WireGuard", "Oracle Cloud", "MikroTik", "Docker"]
            },
            {
                title: "Personal Infrastructure",
                href: "https://thomasjeferssonvaz.dev.br",
                desc: "Self-hosted ecosystem on mikrolabs.dev and thomasjeferssonvaz.dev.br, with a Cloudflare Tunnel on each server, WAF, and sign-in through Cloudflare Access.",
                tags: ["Cloudflare", "Self-hosted", "WAF", "Access"]
            },
            {
                title: "Media & Automation Stack",
                desc: "Entertainment pipeline with Jellyfin, *Arr Stack, and qBittorrent/FlareSolverr for full media automation.",
                tags: ["Jellyfin", "*Arr Stack", "Docker", "Automation"]
            },
            {
                title: "Security & Identity Management",
                desc: "Centralized management with Authentik (SSO/LDAP), Vaultwarden, and Portainer/pgAdmin for administration.",
                tags: ["Authentik", "SSO", "Security", "Vaultwarden"]
            },
            {
                title: "Monitoring & Observability",
                desc: "Zabbix with agents on both servers, Grafana dashboards, and Uptime Kuma for availability. Dashdot for real-time visualization.",
                tags: ["Zabbix", "Grafana", "Uptime Kuma", "Dashdot"]
            },
            {
                title: "Automation & Workspaces",
                desc: "Automation with n8n and Evolution API, plus in-browser desktops with Kasm Workspaces.",
                tags: ["n8n", "Evolution API", "Kasm", "Automation"]
            },
            {
                title: "MikroTech Radio Bot",
                href: "https://mikrolabs.dev/invite",
                desc: "Discord bot for music streaming on demand, with audio served by NodeLink.",
                tags: ["Discord", "NodeLink", "Music", "Docker"]
            }
        ]
    }
};
