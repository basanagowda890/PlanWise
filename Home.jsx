import {
  Calendar,
  Bell,
  CheckCircle2,
  BarChart3,
  ArrowRight,
  Menu,
} from "lucide-react";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">

      {/* ================= NAVBAR ================= */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-indigo-600">
            PlanWise
          </h1>

          <nav className="hidden md:flex gap-8 font-medium">
            <a href="#" className="hover:text-indigo-600">
              Home
            </a>

            <a href="#" className="hover:text-indigo-600">
              Planner
            </a>

            <a href="#" className="hover:text-indigo-600">
              Progress
            </a>

            <a href="#" className="hover:text-indigo-600">
              Profile
            </a>
          </nav>

          <button className="hidden md:block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
            Get Started
          </button>

          <Menu className="md:hidden" />
        </div>
      </header>

      {/* ================= HERO ================= */}

      <section className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white">

        <div className="max-w-7xl mx-auto px-8 py-24 grid md:grid-cols-2 items-center gap-12">

          <div>

            <h1 className="text-6xl font-bold leading-tight mb-6">
              Organize Your Student Life With
              <span className="text-yellow-300"> PlanWise</span>
            </h1>

            <p className="text-xl text-indigo-100 mb-8">
              Manage daily routines, assignments, study sessions,
              reminders and productivity in one beautiful planner.
            </p>

            <div className="flex gap-4">

              <button className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition">

                Start Planning

              </button>

              <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-indigo-700 transition">

                Learn More

              </button>

            </div>

          </div>

          {/* Hero Image */}

          <div>

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
              alt="Student Planning"
              className="rounded-3xl shadow-2xl"
            />

          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white rounded-2xl p-8 shadow">

            <h2 className="text-4xl font-bold text-indigo-600">250+</h2>

            <p className="mt-2">Tasks Completed</p>

          </div>

          <div className="bg-white rounded-2xl p-8 shadow">

            <h2 className="text-4xl font-bold text-green-600">30+</h2>

            <p className="mt-2">Study Sessions</p>

          </div>

          <div className="bg-white rounded-2xl p-8 shadow">

            <h2 className="text-4xl font-bold text-orange-500">95%</h2>

            <p className="mt-2">Productivity</p>

          </div>

          <div className="bg-white rounded-2xl p-8 shadow">

            <h2 className="text-4xl font-bold text-red-500">14</h2>

            <p className="mt-2">Day Streak</p>

          </div>

        </div>

      </section>

      {/* ================= FEATURES ================= */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-4xl font-bold text-center mb-4">
            Everything You Need
          </h2>

          <p className="text-center text-gray-500 mb-16">
            Stay productive every single day.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="p-8 rounded-2xl shadow hover:shadow-xl transition">

              <Calendar
                className="text-indigo-600 mb-4"
                size={45}
              />

              <h3 className="font-bold text-xl mb-3">
                Smart Planner
              </h3>

              <p>
                Schedule your daily classes, homework and personal
                activities easily.
              </p>

            </div>

            <div className="p-8 rounded-2xl shadow hover:shadow-xl transition">

              <Bell
                className="text-pink-500 mb-4"
                size={45}
              />

              <h3 className="font-bold text-xl mb-3">
                Smart Reminders
              </h3>

              <p>
                Never miss assignments with timely reminders and
                notifications.
              </p>

            </div>

            <div className="p-8 rounded-2xl shadow hover:shadow-xl transition">

              <BarChart3
                className="text-green-600 mb-4"
                size={45}
              />

              <h3 className="font-bold text-xl mb-3">
                Progress Tracking
              </h3>

              <p>
                Visualize your productivity using beautiful charts and
                reports.
              </p>

            </div>

            <div className="p-8 rounded-2xl shadow hover:shadow-xl transition">

              <CheckCircle2
                className="text-orange-500 mb-4"
                size={45}
              />

              <h3 className="font-bold text-xl mb-3">
                Daily Goals
              </h3>

              <p>
                Complete tasks, maintain streaks and achieve your study
                goals.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= CALL TO ACTION ================= */}

      <section className="bg-indigo-600 text-white py-20">

        <div className="max-w-4xl mx-auto text-center px-8">

          <h2 className="text-5xl font-bold mb-6">

            Start Planning Smarter Today

          </h2>

          <p className="text-xl mb-10 text-indigo-100">

            Join thousands of students who organize their daily life
            with PlanWise.

          </p>

          <button className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-2 hover:scale-105 transition">

            Get Started

            <ArrowRight size={20} />

          </button>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-gray-900 text-gray-300">

        <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-8">

          <div>

            <h2 className="text-3xl font-bold text-white mb-4">
              PlanWise
            </h2>

            <p>
              Smart Student Daily Planner that helps you stay organized,
              productive and focused.
            </p>

          </div>

          <div>

            <h3 className="font-semibold text-white mb-4">
              Quick Links
            </h3>

            <p>Home</p>
            <p>Planner</p>
            <p>Progress</p>
            <p>Profile</p>

          </div>

          <div>

            <h3 className="font-semibold text-white mb-4">
              Contact
            </h3>

            <p>Email: support@planwise.com</p>
            <p>Phone: +91 98765 43210</p>

          </div>

        </div>

        <div className="border-t border-gray-700 py-6 text-center">

          © 2026 PlanWise. All Rights Reserved.

        </div>

      </footer>

    </div>
  );
}