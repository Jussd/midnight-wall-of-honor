import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gray-800 bg-gray-950/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4">
              <span className="gradient-text">Midnight Wall of Honor</span>
            </h3>
            <p className="text-gray-400 text-sm mb-4 max-w-md">
              The premier crypto community gallery for digital art and memes. 
              Submit your creations, vote for your favorites, and get recognized 
              on the Wall of Honor.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-500">Built with</span>
              <span className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-400 border border-purple-500/30">Next.js</span>
              <span className="text-xs px-2 py-1 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">Supabase</span>
              <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">Tailwind</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/arts" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Art Gallery
                </Link>
              </li>
              <li>
                <Link href="/memes" className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
                  Meme Hall
                </Link>
              </li>
              <li>
                <Link href="/submit" className="text-gray-400 hover:text-pink-400 transition-colors text-sm">
                  Submit Creation
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Community</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://discord.gg/QJbNHx58" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Discord
                </a>
              </li>
              <li>
                <a href="https://x.com/MidnightNtwrk" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Twitter / X
                </a>
              </li>
              <li>
                <Link href="/guidelines" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Guidelines
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Midnight Wall of Honor. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-gray-500 hover:text-gray-400 transition-colors text-sm">
              Privacy
            </Link>
            <Link href="#" className="text-gray-500 hover:text-gray-400 transition-colors text-sm">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}