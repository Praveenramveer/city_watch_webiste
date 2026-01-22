import { Link } from "wouter";
import { Shield } from "lucide-react";

export function Navigation() {
  return (
    <nav className="border-b border-white/10 bg-[#0B1220]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <Shield className="h-7 w-7 text-[#2EC4B6] shield-glow" />
            <span className="font-display font-bold text-lg tracking-tight text-white uppercase">
              CivicAlert <span className="text-[#2EC4B6] font-medium font-body normal-case">Network</span>
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/register">
              <button className="text-sm font-semibold text-white/60 hover:text-[#2EC4B6] transition-colors">
                Citizen Registration
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
