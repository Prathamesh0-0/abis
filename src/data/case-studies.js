export const caseStudies = [
  {
    client: 'Meridian Health',
    tag: 'Healthcare Platform Modernization',
    metric: '$2.4M Annual Savings',
    metric2: '40% Faster Claims Processing',
    description:
      'Migrated a 15-year legacy claims system to a cloud-native microservices architecture on AWS. Reduced processing time from hours to minutes while maintaining 99.99% uptime during cutover. The new platform handles 50K+ claims daily with auto-scaling infrastructure.',
    tech: ['AWS', 'Kubernetes', 'React', 'Node.js', 'PostgreSQL', 'Kafka', 'Terraform'],
    link: '/case-studies/meridian-health',
    categories: ['software', 'cloud', 'modernization'],
    featured: true,
  },
  {
    client: 'Vertex Financial',
    tag: 'FinTech Trading Platform',
    metric: '3.2x Throughput Increase',
    metric2: 'Zero-Downtime Deploys',
    description:
      'Built a high-frequency trading platform processing 1M+ transactions/second. Implemented event-driven architecture with sub-millisecond latency. Achieved SOC 2 Type II compliance while enabling 50+ deployments per day.',
    tech: ['Go', 'gRPC', 'Redis', 'TimescaleDB', 'Kubernetes', 'Prometheus', 'ArgoCD'],
    link: '/case-studies/vertex-financial',
    categories: ['software', 'cloud'],
  },
  {
    client: 'Apex Logistics',
    tag: 'Supply Chain Optimization',
    metric: '60% Operational Cost Reduction',
    metric2: 'Real-time Fleet Tracking',
    description:
      'Modernized a fragmented logistics network into a unified platform with real-time visibility across 500+ vehicles. Integrated IoT telemetry, route optimization, and predictive maintenance. Reduced fuel costs by 23% and improved on-time delivery to 97%.',
    tech: ['AWS IoT', 'Python', 'React Native', 'PostGIS', 'Kafka', 'EKS', 'GraphQL'],
    link: '/case-studies/apex-logistics',
    categories: ['software', 'modernization'],
  },
  {
    client: 'Summit Insurance',
    tag: 'Policy Administration System',
    metric: '80% Faster Quote-to-Bind',
    metric2: '99.9% Uptime SLA',
    description:
      'Replaced a monolithic policy admin system with a modular, API-first platform. Enabled new product launches in weeks instead of months. Integrated with 15+ carrier systems and regulatory reporting frameworks.',
    tech: ['.NET Core', 'Azure', 'SQL Server', 'Event Grid', 'API Management', 'Blazor'],
    link: '/case-studies/summit-insurance',
    categories: ['software', 'modernization'],
  },
  {
    client: 'Nova Technologies',
    tag: 'Developer Platform & CI/CD',
    metric: '90% Faster Build Times',
    metric2: '200+ Daily Deployments',
    description:
      'Architected an internal developer platform for 300+ engineers. Standardized CI/CD pipelines, ephemeral environments, and self-service infrastructure. Reduced onboarding from days to hours with GitOps workflows.',
    tech: ['Kubernetes', 'ArgoCD', 'Backstage', 'GitHub Actions', 'Helm', 'Vault', 'Istio'],
    link: '/case-studies/nova-technologies',
    categories: ['cloud', 'software'],
  },
  {
    client: 'Core Banking Group',
    tag: 'Core Banking Transformation',
    metric: '$12M Annual Savings',
    metric2: 'PCI-DSS Level 1 Certified',
    description:
      'Led a multi-year core banking transformation for a $50B institution. Decommissioned 40+ legacy applications, migrated 200M+ accounts to a modern event-sourced ledger. Achieved regulatory compliance ahead of mandate.',
    tech: ['Java', 'Spring Boot', 'Oracle', 'Kafka', 'OpenShift', 'Ansible', 'JMeter'],
    link: '/case-studies/core-banking',
    categories: ['software', 'modernization', 'cloud'],
  },
  {
    client: 'Pulse Energy',
    tag: 'Smart Grid Analytics Platform',
    metric: '15% Grid Efficiency Gain',
    metric2: 'Real-time 10M+ Meters',
    description:
      'Built a real-time analytics platform ingesting data from 10M+ smart meters. Implemented ML-powered demand forecasting and anomaly detection. Enabled dynamic pricing programs saving consumers $40M annually.',
    tech: ['AWS', 'Flink', 'Scala', 'Cassandra', 'SageMaker', 'React', 'Mapbox'],
    link: '/case-studies/pulse-energy',
    categories: ['software', 'cloud'],
  },
  {
    client: 'Horizon Staffing',
    tag: 'Engineering Team Augmentation',
    metric: '40 Engineers Placed',
    metric2: '96% 12-Month Retention',
    description:
      'Provided 40+ senior engineers across 8 product teams for a Series C startup scaling to IPO. Delivered principal-level talent in React, Go, Kubernetes, and ML. Teams shipped 3 major product releases on schedule.',
    tech: ['React', 'TypeScript', 'Go', 'Python', 'Kubernetes', 'AWS', 'PostgreSQL', 'GraphQL'],
    link: '/case-studies/horizon-staffing',
    categories: ['staffing', 'software'],
  },
];
