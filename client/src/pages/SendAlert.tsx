import { useForm } from "react-hook-form";
import { useCreateAlert, type AlertFormData } from "@/hooks/use-admin";
import { Navigation } from "@/components/Navigation";
import { Loader2, Upload, ShieldAlert, MapPin, User, Phone, FileText, Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SuccessOverlay } from "@/components/SuccessOverlay";
import { useLocation } from "wouter";

const INDIAN_STATES = [
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Tamil Nadu",
  "Telangana"
];

export default function SendAlert() {
  const { mutate, isPending } = useCreateAlert();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [step, setStep] = useState(1);
  const [, setLocation] = useLocation();

  const form = useForm<AlertFormData>();

  const onSubmit = (data: AlertFormData) => {
    mutate(data, {
      onSuccess: () => {
        setShowSuccess(true);
      }
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0B1220] flex flex-col">
      <div className="absolute inset-0 bg-mesh opacity-30 pointer-events-none" />
      <SuccessOverlay 
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          form.reset();
          setPreviewUrl(null);
          setStep(1);
        }}
        type="admin"
        title="Alert Sent Successfully"
        message="Citizens in the selected region have been notified."
      />
      <Navigation />
      
      {/* Background Shapes */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2EC4B6]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1F3A5F]/20 rounded-full blur-[150px]" />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.5em] text-[#2EC4B6] mb-4">
              <ShieldAlert className="w-5 h-5" />
              Emergency Broadcast Node
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-white uppercase">Broadcast Control</h1>
          </div>
          
          <div className="flex gap-4 items-center">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-2 w-16 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(46,196,182,0.3)] ${step >= i ? 'bg-[#2EC4B6]' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Form Section */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-[3rem] overflow-hidden p-12 sm:p-16 border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)]"
            >
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">
                      <div className="space-y-8">
                        <div className="w-12 h-2 bg-[#2EC4B6] rounded-full mb-8 shadow-[0_0_15px_rgba(46,196,182,0.4)]" />
                        <h2 className="text-sm font-black uppercase tracking-[0.5em] text-white/40 border-b border-white/5 pb-6">Phase I: Identification</h2>
                        <div className="relative border-4 border-dashed border-white/10 rounded-2xl p-20 bg-white/5 hover:bg-white/10 transition-all cursor-pointer group text-center">
                          <input 
                            type="file" 
                            accept="image/*"
                            {...form.register("photo", { required: "Photo is required" })}
                            onChange={(e) => {
                              form.register("photo").onChange(e);
                              handleFileChange(e);
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className="flex flex-col items-center gap-6 text-white/30 group-hover:text-[#2EC4B6] transition-all duration-500">
                            <Upload className="w-16 h-16 group-hover:scale-110 transition-transform" />
                            <div className="space-y-2">
                              <p className="text-sm font-black uppercase tracking-[0.3em]">Mandatory Subject Image</p>
                              <p className="text-xs font-bold opacity-40">ENCRYPTED UPLOAD CHANNEL (MAX 5MB)</p>
                            </div>
                          </div>
                        </div>
                        {form.formState.errors.photo && <p className="text-xs text-[#C44536] font-black uppercase tracking-[0.3em] text-center mt-4">{String(form.formState.errors.photo.message)}</p>}
                      </div>
                      <button type="button" onClick={nextStep} className="w-full py-7 rounded-2xl font-black text-xl uppercase tracking-[0.3em] bg-[#2EC4B6] text-[#0B1220] shadow-[0_0_40px_rgba(46,196,182,0.3)] hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-5">
                        Proceed to Records <ArrowRight className="w-6 h-6" />
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">
                      <div className="space-y-10">
                        <div className="w-12 h-2 bg-[#2EC4B6] rounded-full mb-8 shadow-[0_0_15px_rgba(46,196,182,0.4)]" />
                        <h2 className="text-sm font-black uppercase tracking-[0.5em] text-white/40 border-b border-white/5 pb-6">Phase II: Personal Records</h2>
                        <div className="grid sm:grid-cols-2 gap-10">
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">Legal Full Name</label>
                            <input {...form.register("missingPersonName", { required: "Name is required" })} className="w-full px-6 py-5 rounded-xl bg-white/5 border-2 border-white/10 text-white focus:border-[#2EC4B6] transition-all font-black text-lg" placeholder="Subject Name" />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">Chrono Age</label>
                            <input type="number" {...form.register("age", { required: "Age is required" })} className="w-full px-6 py-5 rounded-xl bg-white/5 border-2 border-white/10 text-white focus:border-[#2EC4B6] transition-all font-black text-lg tabular-nums" placeholder="Years" />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">Biological Gender</label>
                            <select {...form.register("gender", { required: "Required" })} className="w-full px-6 py-5 rounded-xl bg-white/5 border-2 border-white/10 text-white focus:border-[#2EC4B6] transition-all font-black text-lg uppercase tracking-widest">
                              <option value="" className="bg-[#0B1220]">Select</option>
                              <option value="Male" className="bg-[#0B1220]">Male</option>
                              <option value="Female" className="bg-[#0B1220]">Female</option>
                              <option value="Other" className="bg-[#0B1220]">Other</option>
                            </select>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">Alert Sector</label>
                            <select {...form.register("state", { required: "Required" })} className="w-full px-6 py-5 rounded-xl bg-white/5 border-2 border-white/10 text-white focus:border-[#2EC4B6] transition-all font-black text-lg uppercase tracking-widest">
                              <option value="" className="bg-[#0B1220]">Select State</option>
                              {INDIAN_STATES.map(s => <option key={s} value={s} className="bg-[#0B1220]">{s}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-6">
                        <button type="button" onClick={prevStep} className="flex-1 py-6 rounded-xl font-black uppercase tracking-[0.3em] border-2 border-white/10 text-white/40 hover:text-white hover:border-white/20 transition-all">Back</button>
                        <button type="button" onClick={nextStep} className="flex-[2] py-6 rounded-xl font-black uppercase tracking-[0.3em] bg-[#2EC4B6] text-[#0B1220] shadow-[0_0_30px_rgba(46,196,182,0.2)] flex items-center justify-center gap-4">Incident Data <ArrowRight className="w-6 h-6" /></button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">
                      <div className="space-y-10">
                        <div className="w-12 h-2 bg-[#2EC4B6] rounded-full mb-8 shadow-[0_0_15px_rgba(46,196,182,0.4)]" />
                        <h2 className="text-sm font-black uppercase tracking-[0.5em] text-white/40 border-b border-white/5 pb-6">Phase III: Broadcast Payload</h2>
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">Verified Contact Link</label>
                            <input {...form.register("contactNumber", { required: "Required" })} className="w-full px-8 py-6 rounded-xl bg-white/5 border-2 border-white/10 text-white focus:border-[#2EC4B6] transition-all font-black text-2xl tracking-[0.2em] tabular-nums" placeholder="98765 43210" />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">Distinguishing Identifiers</label>
                            <textarea {...form.register("description", { required: "Required" })} className="w-full px-8 py-6 rounded-xl bg-white/5 border-2 border-white/10 text-white focus:border-[#2EC4B6] transition-all font-bold text-lg min-h-[160px] leading-relaxed" placeholder="Physical marks, clothing details, behavioral patterns..." />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">Last Presence Coordinate</label>
                            <input {...form.register("lastSeenLocation", { required: "Required" })} className="w-full px-8 py-6 rounded-xl bg-white/5 border-2 border-white/10 text-white focus:border-[#2EC4B6] transition-all font-black text-lg" placeholder="Primary Landmark or Sector" />
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-6">
                        <button type="button" onClick={prevStep} className="flex-1 py-6 rounded-xl font-black uppercase tracking-[0.3em] border-2 border-white/10 text-white/40 hover:text-white hover:border-white/20 transition-all">Back</button>
                        <button type="submit" disabled={isPending || showSuccess} className="flex-[3] py-7 rounded-2xl font-black uppercase tracking-[0.4em] bg-[#2EC4B6] text-[#0B1220] shadow-[0_0_60px_rgba(46,196,182,0.4)] flex items-center justify-center gap-5 hover:scale-[1.03] active:scale-[0.97] transition-all">
                          {isPending ? <Loader2 className="w-8 h-8 animate-spin" /> : showSuccess ? <Check className="w-8 h-8" /> : "Authorize Broadcast"}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="bg-[#0B1220] rounded-[3rem] overflow-hidden shadow-[0_0_120px_rgba(0,0,0,0.8)] border-2 border-white/5">
                <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/2 backdrop-blur-md">
                  <div className="text-[11px] font-black uppercase tracking-[0.5em] text-[#2EC4B6]">Emergency Payload</div>
                  <div className="text-[11px] font-bold text-white/20 uppercase tracking-widest">Node Verified</div>
                </div>
                
                <div className="aspect-[4/3] bg-white/2 relative group overflow-hidden">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Subject" className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/3 animate-pulse">
                      <User className="w-40 h-40" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/80 to-transparent p-12 pt-24">
                    <h4 className="text-4xl font-black text-white mb-3 tracking-tighter uppercase">{form.watch("missingPersonName") || "AWAITING IDENT"}</h4>
                    <div className="flex gap-6 text-[11px] font-black uppercase tracking-[0.4em] text-[#2EC4B6]">
                      <span>{form.watch("age") || "--"} CYCLES</span>
                      <span>•</span>
                      <span>{form.watch("gender") || "---"}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-12 space-y-10 bg-white/1 pb-20">
                  <div className="space-y-8">
                    <div className="flex gap-8 items-start">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 border border-white/5 shrink-0 shadow-inner"><MapPin className="w-6 h-6" /></div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Last Detected</p>
                        <p className="text-lg font-black text-white tracking-wide uppercase leading-tight">{form.watch("lastSeenLocation") || "DATA PENDING"}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-8 items-start">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 border border-white/5 shrink-0 shadow-inner"><Phone className="w-6 h-6" /></div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Response Link</p>
                        <p className="text-2xl font-black text-[#2EC4B6] tracking-[0.3em] tabular-nums">{form.watch("contactNumber") || "00000 00000"}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-8 border-t border-white/5">
                    <div className="bg-[#2EC4B6]/5 rounded-2xl p-6 border border-[#2EC4B6]/10 shadow-inner">
                      <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#2EC4B6] text-center mb-2 opacity-60">Transmission Status</p>
                      <p className="text-xs font-black text-white text-center uppercase tracking-[0.3em] animate-pulse">Authorization Acknowledged</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
