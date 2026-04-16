export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-800 px-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>
      <p className="mb-4 text-gray-300">
        Feel free to reach out for collaborations or opportunities.
      </p>

      <form className="max-w-md mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded bg-gray-700"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded bg-gray-700"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 rounded bg-gray-700"
        ></textarea>
        <button className="bg-blue-500 px-6 py-2 rounded hover:bg-blue-600">
          Send Message
        </button>
      </form>
    </section>
  );
}