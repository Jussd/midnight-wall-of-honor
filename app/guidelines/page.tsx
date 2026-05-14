import Link from "next/link";
import Header from "../components/Header";

export default function GuidelinesPage() {
  return (
    <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <Header />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Community Guidelines</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Help us keep the Midnight Wall of Honor a creative, welcoming space for everyone.
          </p>
        </div>

        {/* Guidelines Cards */}
        <div className="space-y-8">
          {/* Allowed Content */}
          <section className="cyber-card">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-green-400 text-3xl">✅</span>
                <span className="gradient-text">Allowed Content</span>
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Midnight-inspired artwork</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Community memes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Original digital creations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Creative edits and animations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Privacy and Web3 themed content</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Not Allowed */}
          <section className="cyber-card border-red-500/20">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-red-400 text-3xl">🚫</span>
                <span className="gradient-text">Not Allowed</span>
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">NSFW content</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Hate speech or harassment</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Stolen artwork</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Spam submissions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Offensive or illegal material</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">AI spam with no creative effort</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Moderation */}
          <section className="cyber-card">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-yellow-400 text-3xl">⚖️</span>
                <span className="gradient-text">Moderation</span>
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">All submissions are reviewed before approval</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Moderators may reject low-quality or inappropriate content</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-400 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Repeated abuse may result in upload restrictions</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Community Spirit */}
          <section className="cyber-card border-purple-500/30 bg-gradient-to-br from-purple-900/10 to-indigo-900/10">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-purple-400 text-3xl">🌙</span>
                <span className="gradient-text">Community Spirit</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Midnight Wall of Honor exists to celebrate creativity, privacy, and the Midnight community.
              </p>
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/submit"
            className="discord-btn inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Submit Your Creation
          </Link>
        </div>
      </div>
    </main>
  );
}