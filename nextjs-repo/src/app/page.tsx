import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-200 py-10 px-6">

      {/* Main Container */}
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-8">

        {/* Profile Section */}
        <section className="text-center">
          <Image
            src="/nashia tul lail.image.jpeg"
            alt="Nashia Tul Lail"
            width={180}
            height={180}
            className="rounded-full mx-auto border-4 border-gray-400 shadow-lg"
          />

          <h1 className="text-5xl font-bold text-gray-800 mt-6">
            Welcome to My AI World
          </h1>

          <h2 className="text-3xl font-semibold text-blue-600 mt-3">
            I'm Nashia Tul Lail
          </h2>

          <p className="text-gray-600 text-lg mt-5 max-w-3xl mx-auto">
            I am a passionate web developer exploring modern technologies like
            Next.js, TypeScript, Tailwind CSS and Artificial Intelligence.
            My goal is to create smart, creative and user-friendly digital
            experiences.
          </p>

          <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl transition">
            Explore AI
          </button>
        </section>


        {/* AI Introduction */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center">
            What is Artificial Intelligence?
          </h2>

          <p className="text-gray-600 text-center mt-4 max-w-4xl mx-auto">
            Artificial Intelligence (AI) is a technology that allows machines
            to learn, analyze information and perform tasks that normally
            require human intelligence. AI is transforming healthcare,
            education, business and many other industries.
          </p>
        </section>


        {/* AI Image */}
        <section className="mt-10">
          <Image
            src="/ai.jpeg"
            alt="Artificial Intelligence"
            width={900}
            height={450}
            className="rounded-2xl shadow-lg mx-auto"
          />
        </section>

{/* AI Video */}
<section className="mt-16">
  <h2 className="text-3xl font-bold text-center text-gray-800">
    Watch AI in Action
  </h2>

  <div className="mt-8 flex justify-center">
    <video
      controls
      autoPlay
      muted
      loop
      className="rounded-2xl shadow-xl w-full max-w-4xl"
    >
      <source src="/ai-video.mp4" type="video/mp4" />
    </video>
  </div>
</section>
        {/* AI Features */}
        <section className="mt-16">
          {/* AI Statistics */}
<section className="mt-16">
  <h2 className="text-3xl font-bold text-gray-800 text-center">
    AI Statistics
  </h2>

  <div className="grid md:grid-cols-4 gap-6 mt-8">

    <div className="bg-blue-600 text-white rounded-2xl p-8 text-center">
      <h3 className="text-4xl font-bold">95%</h3>
      <p>Automation Efficiency</p>
    </div>

    <div className="bg-green-600 text-white rounded-2xl p-8 text-center">
      <h3 className="text-4xl font-bold">500+</h3>
      <p>AI Tools Available</p>
    </div>

    <div className="bg-purple-600 text-white rounded-2xl p-8 text-center">
      <h3 className="text-4xl font-bold">40%</h3>
      <p>Business Growth</p>
    </div>

    <div className="bg-red-600 text-white rounded-2xl p-8 text-center">
      <h3 className="text-4xl font-bold">24/7</h3>
      <p>AI Support</p>
    </div>

  </div>
</section>
          <h2 className="text-3xl font-bold text-gray-800 text-center">
            AI Technologies
          </h2>

          <div className="grid md:grid-cols-4 gap-6 mt-8">

            <div className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-blue-600">
                🧠 Machine Learning
              </h3>
              <p className="text-gray-600 mt-3">
                AI systems learn from data and improve their performance.
              </p>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-blue-600">
                💬 NLP
              </h3>
              <p className="text-gray-600 mt-3">
                AI understands and processes human language.
              </p>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-blue-600">
                👁 Computer Vision
              </h3>
              <p className="text-gray-600 mt-3">
                AI can analyze images and understand visual information.
              </p>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-blue-600">
                🤖 Robotics
              </h3>
              <p className="text-gray-600 mt-3">
                AI helps robots perform smart and automated tasks.
              </p>
            </div>

          </div>
        </section>


        {/* Applications */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center">
            AI Applications
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            {[
              "Healthcare",
              "Education",
              "Cyber Security",
              "Smart Assistants",
              "Self Driving Cars",
              "Business Automation",
            ].map((item) => (
              <div
                key={item}
                className="bg-blue-50 p-6 rounded-xl text-center shadow"
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  {item}
                </h3>
              </div>
            ))}

          </div>
        </section>

{/* Popular AI Tools */}
<section className="mt-16">
  <h2 className="text-3xl font-bold text-gray-800 text-center">
    Popular AI Tools
  </h2>

  <div className="grid md:grid-cols-3 gap-6 mt-8">

    <div className="bg-white shadow-lg rounded-xl p-6">
      <h3 className="text-2xl font-bold text-gray-600">🤖 ChatGPT</h3>
      <p className="mt-3 text-gray-600">
        AI assistant for answering questions, coding and writing.
      </p>
    </div>

    <div className="bg-white shadow-lg rounded-xl p-6">
      <h3 className="text-2xl font-bold text-gray-600">🎨 Midjourney</h3>
      <p className="mt-3 text-gray-600">
        Create amazing AI-generated artwork.
      </p>
    </div>

    <div className="bg-white shadow-lg rounded-xl p-6">
      <h3 className="text-2xl font-bold text-gray-600">🎬 Runway ML</h3>
      <p className="mt-3 text-gray-600">
        Generate and edit videos using AI.
      </p>
    </div>

  </div>
</section>

{/* FAQ */}
<section className="mt-16 text center">
  <h2 className="text-3xl font-bold text-gray-800 text-center">
    Frequently Asked Questions
  </h2>

  <div className="space-y-4 mt-8">

    <details className="bg-gray-600 rounded-xl p-5">
      <summary className="font-bold cursor-pointer">
        What is AI?
      </summary>
      <p className="mt-3 text-gray-600">
        Artificial Intelligence enables computers to learn, reason and solve
        problems like humans.
      </p>
    </details>

    <details className="bg-gray-600 rounded-xl p-5">
      <summary className="font-bold cursor-pointer">
        Where is AI used?
      </summary>
      <p className="mt-3 text-gray-600">
        AI is used in healthcare, finance, education, robotics and many
        industries.
      </p>
    </details>

  </div>
</section>
        {/* About Me */}
        <section className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            About Me
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            My name is Nashia Tul Lail. I am interested in web development
            and artificial intelligence. I enjoy creating modern websites
            using Next.js, TypeScript and Tailwind CSS while exploring the
            future possibilities of AI.
          </p>
        </section>


        {/* Footer */}
        <footer className="mt-16 border-t pt-6 text-center text-gray-600">
          © 2026 Nashia Tul Lail | Built with Next.js, TypeScript & Tailwind CSS
        </footer>

      </div>

    </main>
  );
}
