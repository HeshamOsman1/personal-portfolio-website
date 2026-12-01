export const profile = {
  name: "Hesham Osman",
  title: "DevOps & Cloud Engineer",
  phone: "+201102227723",
  email: "hosman917@gmail.com",
  linkedin: "https://www.linkedin.com/in/hesham-osman-69b248121/",
  github: "https://github.com/HeshamOsman1",
  location: "Cairo, Egypt",
  cv: "/Hesham-Osman-CV.pdf",
  photo: "/profile.jpg",
  summary:
    "I build and automate cloud infrastructure on AWS, ship containerized applications to Kubernetes, and wire up CI/CD pipelines with security scanning and monitoring built in. I came to DevOps from mechanical engineering and the MERN stack, so I understand both the systems and the code that runs on them.",
};

// Hero pipeline: the tools actually used in my projects
export const pipeline = [
  {
    stage: "Code",
    tool: "Git, GitHub, GitLab",
    icons: ["git", "github", "gitlab"],
  },
  {
    stage: "Build",
    tool: "Jenkins, GitHub Actions",
    icons: ["jenkins", "githubactions"],
  },
  { stage: "Scan", tool: "SonarQube, Trivy", icons: ["sonarqube", "trivy"] },
  {
    stage: "Provision",
    tool: "Terraform, Ansible",
    icons: ["terraform", "ansible"],
  },
  {
    stage: "Deploy",
    tool: "Docker, Kubernetes, Helm",
    icons: ["docker", "kubernetes", "helm"],
  },
  {
    stage: "Observe",
    tool: "Prometheus, Grafana",
    icons: ["prometheus", "grafana"],
  },
];

export const experience = [
  {
    role: "DevOps & Cloud Engineer Intern",
    org: "DolfinED",
    period: "Jun 2025 – Apr 2026",
    points: [
      "Provisioned AWS infrastructure with Terraform: VPC, subnets, IAM and Amazon EKS.",
      "Containerized applications with Docker and deployed them on Kubernetes using Deployments, Services, Ingress and Helm.",
      "Built CI/CD pipelines in Jenkins and GitHub Actions covering build, test, security scan, containerization and deployment.",
      "Added SonarQube code analysis and Trivy vulnerability scanning to DevSecOps workflows.",
      "Set up monitoring and observability with Prometheus and Grafana.",
    ],
  },
];

export const projects = [
  {
    title: "3-Tier Full-Stack Web Application",
    link: "https://github.com/HeshamOsman1",
    linkLabel: "GitHub",
    text: "Node.js and Express app with MongoDB, delivered by a Jenkins pipeline that runs tests, SonarQube analysis and Trivy scans, builds a Docker image, pushes it to Docker Hub and deploys to Amazon EKS.",
    tags: [
      ["Jenkins", "jenkins"],
      ["SonarQube", "sonarqube"],
      ["Trivy", "trivy"],
      ["Docker", "docker"],
      ["Kubernetes", "kubernetes"],
      ["EKS", "aws"],
      ["Node.js", "nodejs"],
      ["MongoDB", "mongodb"],
    ],
  },
  {
    title: "End-to-End DevSecOps Project",
    link: "https://gitlab.com/",
    linkLabel: "GitLab",
    text: "GitLab CI/CD workflow with code quality checks and image publishing. Terraform provisions the VPC, IAM and EKS cluster; the app runs behind the AWS Load Balancer Controller with Prometheus, Grafana and Alertmanager alerting.",
    tags: [
      ["GitLab CI/CD", "gitlab"],
      ["SonarQube", "sonarqube"],
      ["Trivy", "trivy"],
      ["Docker", "docker"],
      ["Terraform", "terraform"],
      ["EKS", "aws"],
      ["Kubernetes", "kubernetes"],
      ["Prometheus", "prometheus"],
      ["Grafana", "grafana"],
    ],
  },
  {
    title: "WordPress on Kubernetes with AWS CSI Drivers",
    link: "https://github.com/HeshamOsman1",
    linkLabel: "GitHub",
    text: "WordPress and MySQL on a kubeadm cluster running on EC2. EBS provides block storage and EFS shared storage through CSI drivers, with PVCs, IAM roles and a LoadBalancer service.",
    tags: [
      ["kubeadm", "kubernetes"],
      ["EC2", "aws"],
      ["EBS", "aws"],
      ["EFS", "aws"],
      ["WordPress", "wordpress"],
      ["MySQL", "mysql"],
    ],
  },
  {
    title: "Automated VM Backup to Amazon S3",
    link: "https://github.com/HeshamOsman1",
    linkLabel: "GitHub",
    text: "A Bash script that compresses data from an EC2 instance, uploads it to S3 with the AWS CLI and runs on a cron schedule.",
    tags: [
      ["Bash", "bash"],
      ["AWS CLI", "aws"],
      ["S3", "aws"],
      ["cron", null],
    ],
  },
];

export const toolLabels = {
  aws: "AWS",
  terraform: "Terraform",
  ansible: "Ansible",
  bash: "Bash",
  docker: "Docker",
  kubernetes: "Kubernetes",
  helm: "Helm",
  jenkins: "Jenkins",
  githubactions: "GitHub Actions",
  gitlab: "GitLab CI/CD",
  sonarqube: "SonarQube",
  trivy: "Trivy",
  prometheus: "Prometheus",
  grafana: "Grafana",
  nginx: "Nginx",
  apache: "Apache",
  linux: "Linux",
  python: "Python",
  javascript: "JavaScript",
  git: "Git",
  github: "GitHub",
};

export const skillGroups = [
  {
    title: "Cloud (AWS)",
    art: "cloud",
    tools: ["aws"],
    extras: [
      "EC2",
      "VPC",
      "IAM",
      "S3",
      "EBS",
      "EFS",
      "RDS",
      "ECR",
      "EKS",
      "ACM",
      "Route 53",
      "ELB",
      "Auto Scaling",
    ],
  },
  {
    title: "Infrastructure as Code & Automation",
    art: "automation",
    tools: ["terraform", "ansible", "bash"],
  },
  {
    title: "Containers & Orchestration",
    art: "containers",
    tools: ["docker", "kubernetes", "helm"],
  },
  {
    title: "CI/CD & DevSecOps",
    art: "pipeline",
    tools: ["jenkins", "githubactions", "gitlab", "sonarqube", "trivy"],
  },
  {
    title: "Monitoring & Observability",
    art: "monitoring",
    tools: ["prometheus", "grafana"],
    extras: ["Alertmanager"],
  },
  {
    title: "Networking & Web Servers",
    art: "network",
    tools: ["nginx", "apache"],
    extras: [
      "VPC",
      "Subnets",
      "Security Groups",
      "Load Balancers",
      "DNS",
      "TLS/SSL",
    ],
  },
  {
    title: "Linux & Scripting",
    art: "terminal",
    tools: ["linux", "bash", "python", "javascript"],
  },
  { title: "Version Control", art: "git", tools: ["git", "github", "gitlab"] },
];

export const education = [
  ["MERN Stack Development Diploma", "Route Academy", "Mar 2024"],
  [
    "B.Sc. Mechanical Engineering",
    "Helwan University, Very Good with Honors",
    "2016",
  ],
];

// Certificates. To add one: copy an entry, put the image in public/certs/ and set
// image: "/certs/your-file.jpg". credentialUrl is optional (verification link).
// tools: icon keys from src/icons.js, used to link the certificate to the Skills section.
export const certificates = [
  {
    title: "AWS Cloud practitioner",
    issuer: "Dolfined Academy",
    date: "Feb 2026",
    text: "Applied training in AWS, Infrastructure as Code, containers, CI/CD and Kubernetes through hands-on labs and project work.",
    tools: ["aws", "terraform"],
    image: "/certs/aws core.PNG",
    credentialUrl: null,
  },
  {
    title: "Backend NodeJs Diploma",
    issuer: "Route Academy",
    date: "jul 2025",
    text: "MERN stack diploma.",
    tools: [
      "NodeJs",
      "JS",
      "E-commerce app",
      "stripe",
      "jwt",
      "vercel",
      "GitHub",
    ],
    image: "/certs/backend-route.jpeg",
    credentialUrl: null,
  },
  {
    title: "Terraform Course",
    issuer: "KodeKlode Academy",
    date: "May 2025",
    text: "Applied training in AWS, Infrastructure as Code, containers, CI/CD and Kubernetes through hands-on labs and project work.",
    tools: ["aws", "terraform", "IaC"],
    image: "/certs/terraform kodeklode.PNG",
    credentialUrl: null,
  },
  {
    title: "Docker Course",
    issuer: "Udemy",
    date: "June 2026",
    text: "containerize applications",
    tools: ["VM", "Docker"],
    image: "/certs/docker-udemy.jpeg",
    credentialUrl: null,
  },
  {
    title: "Kubernetes Course",
    issuer: "Udemy",
    date: "sept 2026",
    text: "Applied training in AWS, Infrastructure as Code, containers, CI/CD and Kubernetes through hands-on labs and project work.",
    tools: ["docker", "Kubernetes", "aws"],
    image: "/certs/k8s-udemy.jpeg",
    credentialUrl: null,
  },
];
