import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-xl font-semibold tracking-tight">Zyntra</h1>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#" className="hover:opacity-70">Docs</a>
          <a href="#" className="hover:opacity-70">Examples</a>
          <a href="#" className="hover:opacity-70">Pricing</a>
        </div>
        <Button className="rounded-xl">Get Started</Button>
      </nav>

      {/* Hero */}
      <section className="px-8 pt-24 pb-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-semibold leading-tight"
        >
          Build and visualize
          <br /> complex systems
        </motion.h1>

        <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto">
          Zyntra is a visual platform for designing, simulating, and understanding distributed systems and AI pipelines.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Button className="rounded-xl px-6 py-3">Start for free</Button>
          <Button variant="outline" className="rounded-xl px-6 py-3">View Demo</Button>
        </div>

        {/* Hero Visual */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="bg-gray-100 rounded-2xl h-[400px] flex items-center justify-center text-gray-400">
            Interactive Canvas Preview
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="px-8 py-16 text-center">
        <p className="text-sm text-gray-400 mb-6">Trusted by engineers worldwide</p>
        <div className="flex justify-center gap-10 text-gray-400 text-sm">
          <span>Company</span>
          <span>Startup</span>
          <span>DevTool</span>
          <span>Cloud</span>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 py-24 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-semibold">
            Visual system design
          </h2>
          <p className="mt-4 text-gray-500">
            Design scalable architectures using an intuitive drag-and-drop interface built for engineers.
          </p>
        </div>
        <div className="bg-gray-100 h-64 rounded-2xl"></div>

        <div className="bg-gray-100 h-64 rounded-2xl"></div>
        <div>
          <h2 className="text-3xl font-semibold">
            Real-time simulation
          </h2>
          <p className="mt-4 text-gray-500">
            Simulate traffic, latency, and bottlenecks instantly with visual feedback.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-32 text-center">
        <h2 className="text-4xl font-semibold">
          Start building today
        </h2>
        <p className="mt-4 text-gray-500">
          Design systems that scale with confidence.
        </p>
        <Button className="mt-6 px-8 py-3 rounded-xl">
          Get Started
        </Button>
      </section>

      {/* Footer */}
      <footer className="px-8 py-10 text-center text-sm text-gray-400 border-t">
        © {new Date().getFullYear()} Zyntra
      </footer>
    </div>
  );
}
