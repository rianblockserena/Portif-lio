export interface Project {
    slug: string;
    title: string;
    description: string;
    fullDescription: string;
    tags: string[];
    link?: string;
    logo?: string;
    features: string[];
    challenges: string[];
    stack: string[];
}

export const projects: Project[] = [
    {
        slug: "esus-territorio",
        title: "e-SUS Território",
        description: "Validação de app mobile para milhões de usuários. Testes de arquitetura offline-first para o Ministério da Saúde.",
        fullDescription: "Atuei como Analista de QA no projeto e-SUS Território, uma aplicação crítica utilizada por agentes de saúde em todo o Brasil. O foco principal foi garantir a confiabilidade da sincronização de dados em ambientes com conectividade intermitente (offline-first).",
        tags: ["Mobile QA", "Offline-first", "Appium"],
        logo: "/bridge-logo.png",
        features: [
            "Sincronização bidirecional de dados offline/online",
            "Validação de formulários dinâmicos complexos",
            "Testes de compatibilidade com diversos dispositivos Android",
            "Automação de fluxos críticos com Appium"
        ],
        challenges: [
            "Garantir integridade de dados durante conflitos de sincronização",
            "Otimizar performance em dispositivos de baixo custo",
            "Cobrir cenários de borda em áreas remotas"
        ],
        stack: ["Appium", "Android", "Java", "SQL", "Jenkins"]
    },
    {
        slug: "pesquisa-blockchain",
        title: "Pesquisa Blockchain",
        description: "Análise de arquitetura de Identidade Autossoberana (SSI) e documentação de sistemas distribuídos para o CNPq.",
        fullDescription: "Projeto de pesquisa financiado pelo CNPq focado em Identidade Autossoberana (Self-Sovereign Identity - SSI) e suas aplicações em governança digital. Realizei análises comparativas de frameworks como Hyperledger Indy e Aries.",
        tags: ["Blockchain", "SSI", "Research"],
        logo: "/blockchain-logo.svg",
        features: [
            "Análise de arquitetura de redes DLT (Distributed Ledger Technology)",
            "Implementação de provas de conceito (PoC) de credenciais verificáveis",
            "Documentação técnica de padrões W3C (DIDs, Verifiable Credentials)",
            "Publicação de artigos acadêmicos sobre privacidade e segurança"
        ],
        challenges: [
            "Interoperabilidade entre diferentes redes blockchain",
            "Escalabilidade de soluções de identidade descentralizada",
            "Curva de aprendizado de tecnologias emergentes"
        ],
        stack: ["Hyperledger Indy", "Hyperledger Aries", "Python", "Docker", "Linux"]
    },
    {
        slug: "sanitizacao-dados",
        title: "Sanitização de Dados",
        description: "Automação Python para processamento de dados brutos e garantia de qualidade de dados.",
        fullDescription: "Desenvolvimento de scripts e pipelines de automação para limpeza, transformação e validação de grandes volumes de dados brutos. O objetivo foi assegurar a qualidade dos dados (Data Quality) antes da ingestão em sistemas de análise.",
        tags: ["Python", "Data QA", "Automation"],
        logo: "/python-logo.svg",
        features: [
            "Scripts Python para detecção de anomalias e duplicatas",
            "Pipelines de ETL (Extract, Transform, Load) automatizados",
            "Relatórios automáticos de qualidade de dados",
            "Integração com bancos de dados SQL e NoSQL"
        ],
        challenges: [
            "Processamento eficiente de grandes datasets",
            "Lidar com formatos de dados inconsistentes e legados",
            "Garantir zero perda de dados durante a sanitização"
        ],
        stack: ["Python", "Pandas", "SQL", "Airflow", "Pytest"]
    }
];
