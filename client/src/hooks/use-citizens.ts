import { useMutation } from "@tanstack/react-query";
import { api, type InsertCitizen } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useRegisterCitizen() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertCitizen) => {
      // Validate with Zod before sending
      const validated = api.citizens.register.input.parse(data);
      
      const res = await fetch(api.citizens.register.path, {
        method: api.citizens.register.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.citizens.register.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Registration failed");
      }

      return api.citizens.register.responses[201].parse(await res.json());
    },
    onSuccess: (data) => {
      toast({
        title: "Registration Successful",
        description: data.message,
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
