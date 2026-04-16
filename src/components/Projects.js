const projects = [
  {
    title: "CI/CD Pipeline",
    description: "Automated deployment using Jenkins & Docker.",
  },
  {
    title: "Kubernetes Cluster",
    description: "Deployed scalable microservices on K8s.",
  },
  {
    title: "Infrastructure as Code",
    description: "Provisioned AWS resources using Terraform.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-lg shadow hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {project.title}
            </h3>
            <p className="text-gray-400">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}