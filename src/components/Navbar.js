export default function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-800 shadow z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between">
        <h1 className="font-bold text-xl">Muhammad Waqas Qureshi (DevOps Engineer)</h1>
        <div className="space-x-4">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}