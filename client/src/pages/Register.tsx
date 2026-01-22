import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCitizenSchema } from "@shared/schema";
import { useRegisterCitizen } from "@/hooks/use-citizens";
import { Navigation } from "@/components/Navigation";
import { ArrowLeft, Loader2, MapPin } from "lucide-react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import type { InsertCitizen } from "@shared/schema";
import { SuccessOverlay } from "@/components/SuccessOverlay";
import { useState } from "react";

const INDIAN_STATES = [
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Tamil Nadu",
  "Telangana"
];

export default function Register() {
  const { mutate, isPending } = useRegisterCitizen();
  const [, setLocation] = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<InsertCitizen>({
    resolver: zodResolver(insertCitizenSchema),
    defaultValues: {
      phoneNumber: "",
      state: "",
    },
  });

  const onSubmit = (data: InsertCitizen) => {
    mutate(data, {
      onSuccess: () => {
        setShowSuccess(true);
      }
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0B1220] flex flex-col">
      <div className="absolute inset-0 bg-mesh opacity-30 pointer-events-none" />
      <SuccessOverlay 
        isOpen={showSuccess}
        onClose={() => setLocation("/")}
        title="Registration Successful"
        message="You will now receive alerts to help protect your community."
      />
      {/* Background Shapes */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2EC4B6]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1F3A5F]/20 rounded-full blur-[150px]" />
      </div>

      <Navigation />
      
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
              <div className="mb-16">
                <div className="w-16 h-2 bg-[#2EC4B6] rounded-full mb-10 shadow-[0_0_20px_rgba(46,196,182,0.5)]" />
                <h1 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase">Secure Enrollment</h1>
                <p className="text-white/50 text-xl font-medium leading-relaxed">Active participation in the national emergency broadcast network. All transmissions are encrypted.</p>
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-16">
                <div className="space-y-10">
                  <div className="space-y-5">
                    <label htmlFor="phoneNumber" className="text-[11px] font-black uppercase tracking-[0.5em] text-white/30">
                      Primary Communication Link
                    </label>
                    <div className="relative group">
                      <span className="absolute left-8 top-1/2 -translate-y-1/2 text-[#2EC4B6] font-black text-2xl">+91</span>
                      <input
                        {...form.register("phoneNumber")}
                        id="phoneNumber"
                        placeholder="00000 00000"
                        className="w-full pl-24 pr-8 py-7 rounded-2xl bg-white/5 border-2 border-white/10 text-white focus:outline-none focus:border-[#2EC4B6] transition-all font-black text-2xl tabular-nums placeholder:text-white/10 shadow-inner"
                      />
                    </div>
                    {form.formState.errors.phoneNumber && (
                      <p className="text-xs text-[#C44536] font-black uppercase tracking-widest pl-2">{form.formState.errors.phoneNumber.message}</p>
                    )}
                  </div>

                  <div className="space-y-5">
                    <label htmlFor="state" className="text-[11px] font-black uppercase tracking-[0.5em] text-white/30">
                      Geographic Alert sector
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-8 top-1/2 -translate-y-1/2 w-7 h-7 text-white/20" />
                      <select
                        {...form.register("state")}
                        id="state"
                        className="w-full pl-20 pr-8 py-7 rounded-2xl bg-white/5 border-2 border-white/10 text-white focus:outline-none focus:border-[#2EC4B6] transition-all appearance-none cursor-pointer font-black text-2xl uppercase tracking-widest"
                      >
                        <option value="" className="bg-[#0B1220]">Select sector</option>
                        {INDIAN_STATES.map((state) => (
                          <option key={state} value={state} className="bg-[#0B1220]">{state}</option>
                        ))}
                      </select>
                    </div>
                    {form.formState.errors.state && (
                      <p className="text-xs text-[#C44536] font-black uppercase tracking-widest pl-2">{form.formState.errors.state.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-10">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full py-7 rounded-2xl font-black text-2xl uppercase tracking-[0.3em] bg-[#2EC4B6] text-[#0B1220] shadow-[0_0_50px_rgba(46,196,182,0.3)] hover:scale-[1.03] active:scale-[0.97] disabled:opacity-50 transition-all flex items-center justify-center gap-5"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-8 h-8 animate-spin" />
                        Synchronizing...
                      </>
                    ) : (
                      "Authorize Link"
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
