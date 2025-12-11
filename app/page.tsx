import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Download, Users, Zap, Star } from "lucide-react"

// Cache homepage for 5 minutes
export const revalidate = 300

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-xl font-semibold text-gray-900">
                SkillEnt
              </Link>
              <div className="hidden md:flex gap-6">
                <Link href="/explore" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                  Explore
                </Link>
                <Link href="#features" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                  Features
                </Link>
                <Link href="#pricing" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                  Pricing
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <button className="text-sm font-medium text-gray-700 hover:text-gray-900">
                  Log in
                </button>
              </Link>
              <Link href="/login">
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
                  Sign up
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        {/* Grid dot pattern */}
        <div className="absolute inset-0 -z-10">
          <svg className="absolute left-0 top-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#e5e7eb" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-full text-sm font-medium text-purple-700 mb-6">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Official Claude Skills Format
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight mb-6">
              We design Claude Skills that create more{' '}
              <span className="text-purple-600">happy</span> in the world
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              A platform for AI enthusiasts and developers to create, share, and discover Claude Skills.
              Join the AGILE Transformation Academy community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login">
                <button className="px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors inline-flex items-center gap-2 shadow-sm">
                  Get started
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/explore">
                <button className="px-6 py-3 bg-white text-gray-900 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
                  Explore skills
                </button>
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                <span>Official Format</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                <span>Free Forever</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                <span>Community Driven</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-gray-500 mb-8">
            Trusted by developers and teams worldwide
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-50">
            <div className="text-2xl font-bold text-gray-400">Claude</div>
            <div className="text-2xl font-bold text-gray-400">Anthropic</div>
            <div className="text-2xl font-bold text-gray-400">OpenAI</div>
            <div className="text-2xl font-bold text-gray-400">AI Academy</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-4">
                <Zap className="w-3.5 h-3.5" />
                Build
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Build skills with the official Claude format
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our intuitive builder supports the complete SKILL.md specification with YAML frontmatter.
                Create professional skills that work seamlessly with Claude AI.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Official Format Support</p>
                    <p className="text-gray-600">100% compatible with Claude's SKILL.md specification</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Visual Editor</p>
                    <p className="text-gray-600">Build skills without writing markdown manually</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Export & Import</p>
                    <p className="text-gray-600">Download skills as ZIP packages ready for Claude</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100 rounded-2xl h-96 flex items-center justify-center">
              <Zap className="w-24 h-24 text-purple-600" />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-2xl h-96 flex items-center justify-center order-2 lg:order-1">
              <Users className="w-24 h-24 text-blue-600" />
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-full text-sm font-medium text-purple-700 mb-4">
                <Users className="w-3.5 h-3.5" />
                Share
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Share with your cohort or publish publicly
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Control who sees your skills. Share privately with your team, limit access to specific cohorts,
                or publish to the world. It's your choice.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Flexible Visibility</p>
                    <p className="text-gray-600">Private, cohort-only, or public access</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Coupon System</p>
                    <p className="text-gray-600">Generate access codes for controlled distribution</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Analytics</p>
                    <p className="text-gray-600">Track downloads and engagement</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              By the numbers
            </h2>
            <p className="text-lg text-gray-600">
              Join a growing community of AI skill creators
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white rounded-xl p-6 border border-purple-100 shadow-sm">
              <p className="text-5xl font-bold text-purple-600 mb-2">100%</p>
              <p className="text-gray-600 font-medium">Claude Compatible</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 border border-blue-100 shadow-sm">
              <p className="text-5xl font-bold text-blue-600 mb-2">Free</p>
              <p className="text-gray-600 font-medium">Forever</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 border border-purple-100 shadow-sm">
              <p className="text-5xl font-bold text-purple-600 mb-2">∞</p>
              <p className="text-gray-600 font-medium">Skills Possible</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 border border-blue-100 shadow-sm">
              <p className="text-5xl font-bold text-blue-600 mb-2">24/7</p>
              <p className="text-gray-600 font-medium">Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-12 border border-purple-100 shadow-sm">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <blockquote className="text-2xl font-medium text-gray-900 mb-8">
                "AI is learnt by doing, and if you fail, doing it again with changes. SkillEnt makes it
                easy to iterate and improve your Claude Skills."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">AGILE Academy</p>
                  <p className="text-sm text-gray-600">AI Transformation Community</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-blue-600 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:32px_32px]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to build your first Claude Skill?
          </h2>
          <p className="text-xl text-purple-100 mb-10">
            Join the AGILE Transformation Academy and start creating today. No credit card required.
          </p>
          <Link href="/login">
            <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors inline-flex items-center gap-2 shadow-xl">
              Get started for free
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <p className="font-semibold text-gray-900 mb-4">Product</p>
              <ul className="space-y-3">
                <li><Link href="/explore" className="text-gray-600 hover:text-gray-900">Explore</Link></li>
                <li><Link href="/login" className="text-gray-600 hover:text-gray-900">Create Skill</Link></li>
                <li><Link href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-4">Resources</p>
              <ul className="space-y-3">
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">Documentation</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">Help Center</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">Community</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-4">Company</p>
              <ul className="space-y-3">
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">About</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">Blog</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-4">Legal</p>
              <ul className="space-y-3">
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">Privacy</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-900">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-center text-gray-600 text-sm">
              © 2024 SkillEnt. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
