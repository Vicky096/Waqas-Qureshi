const skills = [
  "Docker",
  "Kubernetes",
  "AWS",
  "Terraform",
  "Jenkins",
  "GitHub Actions",
  "Linux",
  "Python",
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 bg-gray-800 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-blue-500 px-4 py-2 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}