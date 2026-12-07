export const PORTFOLIO = {
  profile: {
    handle: 'cosmii02',
    name: 'Kenneth Tuisk',
    role: 'SysAdmin · Infrastructure & Tooling Developer',
    company: 'Nixor EE AS',
    location: 'Estonia',
    status: 'SysAdmin @ Nixor EE AS',
    email: 'cosmii02@cosmii02.com',
    domain: 'cosmii02.com',
    summary:
      'Systems administrator and developer working across enterprise Fortinet networks, Kubernetes & GitOps, Linux/Windows fleets, observability, and custom automation & MCP tooling.',
    bio:
      'At Nixor EE AS I manage multi-site Fortinet firewall and switch topologies, Rancher/k3s clusters, Zabbix & Prometheus/Grafana observability, and hybrid Entra ID/Linux/Windows infrastructure — while building Python MCP integrations, operational automation, and open-source panel extensions in Rust, PHP, and C#.',
    links: {
      github: 'https://github.com/cosmii02',
      linkedin: 'https://www.linkedin.com/in/kenneth-tuisk-3a0475209/',
    },
    neofetch: {
      host: 'cosmii02.com',
      os: 'Ubuntu / RHEL / Windows Server',
      infra: 'Fortinet · K8s/Fleet · Proxmox · Zabbix',
      langs: 'Python · Rust · Bash · PowerShell · C# · PHP',
      role: 'SysAdmin @ Nixor EE AS',
      location: 'Estonia (EET/EEST)',
      focus: 'Network Security, GitOps, MCP Tooling',
      uptime: 'Since 2022',
    },
  },

  experience: [
    {
      id: 'nixor',
      company: 'Nixor EE AS',
      role: 'System Administrator',
      period: '2024 — Present',
      current: true,
      summary:
        'Administering multi-site enterprise network security and infrastructure: Fortinet (FortiGate, FortiManager, FortiAnalyzer, FortiSwitch, FortiClient EMS) policy management, VLAN segmentation, and Entra ID-backed IPsec VPNs; Kubernetes & GitOps (Rancher, Fleet, Helm, k3s); Zabbix, Prometheus/Grafana, and Graylog observability; NetBox IPAM/DCIM; UniFi & Omada wireless; Azure, Entra ID, Windows Server, Ubuntu/RHEL, and ManageEngine MDM. Building custom Python MCP servers and PowerShell/Bash tooling to automate network state audits, monitoring, and service-desk workflows.',
      tags: [
        'FortiGate / FMG / FAZ',
        'FortiSwitch',
        'FortiClient EMS',
        'Kubernetes / Rancher Fleet',
        'Helm',
        'Zabbix',
        'Prometheus & Grafana',
        'NetBox',
        'Azure & Entra ID',
        'Ubuntu / RHEL',
        'Windows Server',
        'WireGuard',
        'Graylog',
        'Python MCP',
        'PowerShell',
      ],
    },
    {
      id: 'smit',
      company: 'SMIT — IT and Development Centre',
      subtitle: 'Ministry of the Interior, Estonia',
      role: 'IT Specialist',
      period: '2023 — 2024',
      current: false,
      summary:
        'Diagnosed driver issues on laptops and iPhones managed via MDM. Provisioned employee workstations with role-specific software and drivers, enrolled iOS and macOS fleets into Apple MDM and Jamf Pro, performed secure device/disk erasure during offboarding and swaps, and documented troubleshooting procedures.',
      tags: ['Apple MDM', 'Jamf Pro', 'macOS', 'iOS', 'Driver Diagnostics', 'Endpoint Lifecycle'],
    },
    {
      id: 'gosp',
      company: 'GOSP — Generali Operations Service Platform',
      role: 'Network & Infrastructure',
      period: '2023',
      current: false,
      summary:
        'Configured and worked with Cisco access points, switches, and routers. Deployed and managed Proxmox VE clusters backed by Ceph distributed storage.',
      tags: ['Cisco APs', 'Cisco Switches & Routers', 'Proxmox VE', 'Ceph'],
    },
    {
      id: 'paliverse',
      company: 'Paliverse Apps LLC',
      role: 'QA Tester, Developer & Moderator',
      period: '2022 — 2023',
      current: false,
      summary:
        'Helped moderate the community, tested DualSenseX (DSX) builds, and worked on software features and tooling with Python and C#.',
      tags: ['Python', 'C#', 'DSX Testing', 'Community Ops'],
    },
    {
      id: 'keyhub',
      company: 'Keyhub',
      role: 'Game Server & Linux Administrator',
      period: '2022 — 2026',
      current: false,
      summary:
        'Operated a game server network managed with Pterodactyl panel alongside Linux server administration and configuration across all nodes.',
      tags: ['Pterodactyl', 'Linux', 'Game Infrastructure', 'Docker'],
    },
  ],

  stackCategories: [
    {
      id: 'networking',
      label: 'Networking & Security',
      shortLabel: 'Networking',
      code: '01',
      description: 'Multi-site firewalls, switching, VPN topologies, wireless, and IPAM.',
      items: [
        {
          name: 'Fortinet Ecosystem',
          detail:
            'FortiGate, FortiManager (ADOMs, policy packages, staged installs), FortiAnalyzer log forensics, FortiSwitch VLANs/ACLs, and FortiClient EMS IPsec/SAML VPNs.',
        },
        {
          name: 'WireGuard',
          detail:
            'Multi-subnet server routing, port forwarding, and split-subnet tunneling across VLANs within the same prefix.',
        },
        {
          name: 'Firewalls & Routing',
          detail: 'OPNsense, pfSense, MikroTik RouterOS, and Cisco APs, switches, and routers.',
        },
        {
          name: 'Enterprise Wireless & IPAM',
          detail:
            'UniFi OS Controller (AD RADIUS TLS), TP-Link Omada controllers, and NetBox DCIM/IPAM source-of-truth management.',
        },
      ],
    },
    {
      id: 'containers',
      label: 'Containers, K8s & GitOps',
      shortLabel: 'K8s & Docker',
      code: '02',
      description: 'Containerized workloads, Kubernetes clusters, and GitOps delivery.',
      items: [
        {
          name: 'Kubernetes & GitOps',
          detail:
            'Production clusters with kubeadm/Flannel and k3s, managed via Rancher, Fleet GitOps, and Helm; minikube for local dev.',
        },
        {
          name: 'Docker & Compose',
          detail:
            'End-to-end Docker workflows, custom Dockerfiles, and reproducible multi-container dev/test stacks.',
        },
        {
          name: 'Game Panel Platforms',
          detail:
            'Pterodactyl, Pelican, and Calagopus deployment, custom YAML eggs, and native plugin/extension development.',
        },
      ],
    },
    {
      id: 'observability',
      label: 'Observability & Logging',
      shortLabel: 'Observability',
      code: '03',
      description: 'Infrastructure monitoring, metrics, alerting, and centralized logs.',
      items: [
        {
          name: 'Zabbix',
          detail:
            'Server and proxy administration, major upgrades, Fortinet/host dashboards, API automation, and scripted agent deployments.',
        },
        {
          name: 'Prometheus & Grafana',
          detail: 'Metrics collection, visualization dashboards, alerting, and storage retention tuning.',
        },
        {
          name: 'Graylog & FortiAnalyzer',
          detail: 'Centralized log aggregation, firewall traffic analysis, and root-cause incident triage.',
        },
      ],
    },
    {
      id: 'automation',
      label: 'Automation, AI & Dev',
      shortLabel: 'Automation & Dev',
      code: '04',
      description: 'Custom API integrations, infrastructure tooling, and software development.',
      items: [
        {
          name: 'Custom MCP Servers (Python)',
          detail:
            'Built Model Context Protocol servers integrating FortiManager, FortiAnalyzer, Zabbix, NetBox, Omada, Odoo, and Excel sync workflows.',
        },
        {
          name: 'Bash & PowerShell',
          detail:
            'Automated server provisioning, Zabbix agent rollouts, Active Directory/GPO auditing, and CVE/patch verification.',
        },
        {
          name: 'Application Development',
          detail:
            'Rust, TypeScript, PHP/Filament, C#/.NET, and Python for panel extensions, telemetry bridges, and operational utilities.',
        },
      ],
    },
    {
      id: 'linux',
      label: 'Linux & Virtualization',
      shortLabel: 'Linux & Virt',
      code: '05',
      description: 'Server fleets, hypervisors, distributed storage, and databases.',
      items: [
        {
          name: 'Ubuntu & RHEL',
          detail: 'Production server installation, hardening, troubleshooting, and ongoing fleet maintenance.',
        },
        {
          name: 'Proxmox VE + Ceph',
          detail: 'Cluster setup, Ceph distributed storage integration, administration, and user support.',
        },
        {
          name: 'VMware ESXi & vCenter',
          detail: 'Hypervisor administration and centralized virtual infrastructure management.',
        },
        {
          name: 'MySQL & Plesk',
          detail: 'Database server baseline setup/administration and Plesk web hosting management.',
        },
      ],
    },
    {
      id: 'microsoft',
      label: 'Microsoft & Endpoint MDM',
      shortLabel: 'Microsoft & MDM',
      code: '06',
      description: 'Hybrid identity, directory services, mass imaging, and fleet MDM.',
      items: [
        {
          name: 'Azure, Entra ID & Windows AD',
          detail: 'Hybrid identity, SAML SSO, Group Policy auditing, and Windows Server administration.',
        },
        {
          name: 'Endpoint MDM',
          detail: 'Apple MDM, Jamf Pro, and ManageEngine MDM across macOS, iOS, and Windows endpoints.',
        },
        {
          name: 'ADK, MDT & Exchange',
          detail: 'Automated mass OS deployment via Microsoft ADK/MDT and MS Exchange 2019 administration.',
        },
      ],
    },
  ],

  projects: [
    {
      name: 'calagopus-easyinstall',
      repo: 'cosmii02/calagopus-easyinstall',
      url: 'https://github.com/cosmii02/calagopus-easyinstall',
      language: 'Rust / TypeScript',
      summary:
        'Calagopus panel extension for guided one-click game server installs and updates across Minecraft Java (Vanilla, Paper, Forge, NeoForge, Fabric), Minecraft Bedrock, and Hytale — with build detection and Java image matching.',
      tags: ['Rust', 'TypeScript', 'Calagopus', 'Minecraft', 'Hytale'],
    },
    {
      name: 'pelican-modpackmanager',
      repo: 'cosmii02/pelican-modpackmanager',
      url: 'https://github.com/cosmii02/pelican-modpackmanager',
      language: 'PHP / Filament',
      summary:
        'Pelican panel plugin to browse, install, update, and switch Minecraft modpacks across CurseForge, Modrinth, FTB, and ATLauncher — with automatic egg switching, backups, and plugin installs.',
      tags: ['PHP', 'Filament', 'Pelican', 'CurseForge', 'Modrinth'],
    },
    {
      name: 'RacingDSX',
      repo: 'cosmii02/RacingDSX',
      url: 'https://github.com/cosmii02/RacingDSX',
      language: 'C# / .NET',
      summary:
        'UDP telemetry bridge bringing PlayStation 5 DualSense adaptive trigger feedback to racing titles including Forza and DiRT series via DualSenseX.',
      tags: ['C#', 'UDP Telemetry', 'DualSense', 'DSX'],
    },
    {
      name: 'cosmii02-scripts',
      repo: 'cosmii02/cosmii02',
      url: 'https://github.com/cosmii02/cosmii02',
      language: 'Shell / Bash',
      summary:
        'Collection of Linux SysAdmin automation scripts for provisioning Zabbix agents, DNS, DHCP, mail servers, WordPress (Apache/Nginx), Nagios, SNMPv3, and NTP.',
      tags: ['Bash', 'Zabbix', 'Linux', 'Provisioning'],
    },
  ],
};
