import { Link } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Shield, Bell, Clock, Heart, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0B1220]">
      <div className="absolute inset-0 bg-mesh opacity-40" />
      <Navigation />
      
      {/* Background Abstract Shapes */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            rotate: [0, 45, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[5%] w-[600px] h-[600px] bg-[#2EC4B6]/10 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 100, 0],
            rotate: [0, -45, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] right-[10%] w-[700px] h-[700px] bg-[#1F3A5F]/20 rounded-full blur-[150px]"
        />
      </div>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-40 flex flex-col items-center text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* 3D Shield Section */}
              <div className="relative mb-20 group perspective-1000">
                <div className="absolute inset-0 bg-[#2EC4B6]/20 blur-[100px] scale-150 animate-pulse" />
                
                <motion.div
                  className="relative p-16 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(46,196,182,0.2)] animate-float-3d"
                >
                  <Shield className="w-40 h-40 text-[#2EC4B6] shield-glow relative z-10" />
                  <div className="absolute inset-0 border-2 border-[#2EC4B6]/20 rounded-full scale-110 animate-ping opacity-20" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#2EC4B6]/10 to-transparent rounded-full" />
                </motion.div>
              </div>

              <h1 className="text-6xl sm:text-8xl font-display font-black text-white tracking-tighter leading-[0.85] mb-10">
                Protecting Lives. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2EC4B6] via-[#1F3A5F] to-[#0B1F3B] animate-gradient-x">
                  Reuniting Families.
                </span>
              </h1>
              
              <p className="text-2xl text-white/60 mb-14 max-w-3xl leading-relaxed font-medium">
                Advanced emergency response infrastructure. Join the authenticated 
                network dedicated to communal safety and rapid person recovery.
              </p>

              <div className="flex flex-col sm:flex-row gap-8 items-center">
                <Link href="/register">
                  <button className="group px-14 py-6 bg-[#2EC4B6] text-[#0B1220] rounded-md font-black text-xl uppercase tracking-[0.2em] shadow-[0_0_40px_rgba(46,196,182,0.4)] hover:scale-[1.05] active:scale-[0.98] transition-all duration-500 flex items-center justify-center gap-4 relative overflow-hidden">
                    <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <Bell className="w-6 h-6" />
                    Register Now
                  </button>
                </Link>
                <div className="flex items-center gap-4 px-8 py-5 text-sm font-black uppercase tracking-widest text-white border border-white/10 rounded-md bg-white/5 backdrop-blur-md shadow-2xl">
                  <Clock className="w-5 h-5 text-[#2EC4B6]" />
                  Global Response active
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Feature Sections in Glass Cards */}
        <section className="py-32 px-4 sm:px-6 lg:px-8 bg-black/20">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
            {[
              { icon: Bell, title: "Critical Speed", color: "text-[#2EC4B6]", desc: "Hyper-local SMS broadcasts distributed within seconds of verification." },
              { icon: Heart, title: "Mission Driven", color: "text-red-400", desc: "A compassionate bridge between specialized authorities and citizen volunteers." },
              { icon: Users, title: "Verified Trust", color: "text-blue-400", desc: "Rigorous authentication protocols ensuring absolute alert legitimacy." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-card p-14 rounded-[2.5rem] group hover:bg-white/10 transition-all duration-500 border-white/5 hover:border-white/20"
              >
                <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center ${f.color} mb-10 group-hover:scale-110 transition-transform duration-500`}>
                  <f.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">{f.title}</h3>
                <p className="text-white/50 leading-relaxed font-semibold text-lg">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
