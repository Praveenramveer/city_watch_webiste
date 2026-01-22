import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAdminLogin } from "@/hooks/use-admin";
import { Navigation } from "@/components/Navigation";
import { Loader2, Lock, ShieldAlert, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const loginSchema = z.object({
  key: z.string().min(1, "Admin key is required"),
});

type LoginData = z.infer<typeof loginSchema>;

export default function AdminLogin() {
  const { mutate, isPending } = useAdminLogin();
  
  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginData) => {
    mutate(data.key);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0B1220] flex flex-col">
      <div className="absolute inset-0 bg-mesh opacity-30 pointer-events-none" />
      <Navigation />
      
      {/* Background Shapes */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2EC4B6]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1F3A5F]/20 rounded-full blur-[150px]" />
      </div>

      <main className="flex-1 flex items-center justify-center px-4 py-20 relative z-10">
        <div className="w-full max-w-2xl">
          <Link href="/">
            <button className="flex items-center gap-3 text-sm font-black text-white/40 hover:text-[#2EC4B6] mb-12 transition-all group uppercase tracking-[0.3em]">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-3 transition-transform" />
              Operational Exit
            </button>
          </Link>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/5"
          >
            <div className="p-16 sm:p-20">
              <div className="mb-16 text-center">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 text-white border border-white/10 shadow-2xl shield-glow">
                  <ShieldAlert className="w-10 h-10 text-[#2EC4B6]" />
                </div>
                <h1 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase">Security Gateway</h1>
                <p className="text-[11px] text-white/40 uppercase tracking-[0.3em] font-black">Authorized Personnel Only</p>
              </div>

              <div className="mb-10 p-6 bg-[#C44536]/20 border border-[#C44536]/30 rounded-2xl text-white text-[11px] font-bold uppercase tracking-wider flex gap-4">
                <Lock className="w-5 h-5 shrink-0 text-[#C44536]" />
                This session is monitored. Unauthorized access is strictly prohibited.
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
                <div className="space-y-5">
                  <label htmlFor="key" className="text-[11px] font-black uppercase tracking-[0.5em] text-white/30">
                    Access Key
                  </label>
                  <div className="relative group">
                    <input
                      {...form.register("key")}
                      id="key"
                      type="password"
                      autoComplete="off"
                      placeholder="••••••••••••"
                      className="w-full px-8 py-7 rounded-2xl bg-white/5 border-2 border-white/10 text-white focus:outline-none focus:border-[#2EC4B6] transition-all font-mono text-2xl tracking-widest placeholder:text-white/10 shadow-inner"
                    />
                  </div>
                  {form.formState.errors.key && (
                    <p className="text-xs text-[#C44536] font-black uppercase tracking-widest pl-2">{form.formState.errors.key.message}</p>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full py-7 rounded-2xl font-black text-2xl uppercase tracking-[0.3em] bg-[#2EC4B6] text-[#0B1220] shadow-[0_0_50px_rgba(46,196,182,0.3)] hover:scale-[1.03] active:scale-[0.97] disabled:opacity-50 transition-all flex items-center justify-center gap-5"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-8 h-8 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Initiate Access"
                    )}
                  </button>
                  <p className="text-[11px] text-center text-white/20 mt-14 uppercase tracking-[0.4em] font-black">
                    National Civic-Tech Grid • Protocol 221-B
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
