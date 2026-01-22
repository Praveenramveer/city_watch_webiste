import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { z } from "zod";

// Define the alert form data type (including File)
export type AlertFormData = {
  missingPersonName: string;
  age: string;
  gender: string;
  lastSeenLocation: string;
  state: string;
  photo: FileList;
  contactNumber: string;
  description: string;
};

export function useAdminLogin() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  return useMutation({
    mutationFn: async (key: string) => {
      const validated = api.admin.login.input.parse({ key });
      
      const res = await fetch(api.admin.login.path, {
        method: api.admin.login.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 401) {
          const error = api.admin.login.responses[401].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Login failed");
      }

      return api.admin.login.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      sessionStorage.setItem("adminAuthenticated", "true");
      toast({
        title: "Access Granted",
        description: "Welcome back, Administrator.",
      });
      setLocation("/send-alert");
    },
    onError: (error) => {
      toast({
        title: "Access Denied",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useCreateAlert() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: AlertFormData) => {
      // Validate basic types before creating FormData
      // Note: We use z.coerce for numbers as form inputs are strings
      if (!data.photo || data.photo.length === 0) {
        throw new Error("A photo is required for identification.");
      }

      const formData = new FormData();
      formData.append("missingPersonName", data.missingPersonName);
      formData.append("age", data.age);
      formData.append("gender", data.gender);
      formData.append("lastSeenLocation", data.lastSeenLocation);
      formData.append("state", data.state);
      formData.append("contactNumber", data.contactNumber);
      formData.append("description", data.description);
      formData.append("photo", data.photo[0]);

      const res = await fetch(api.alerts.create.path, {
        method: api.alerts.create.method,
        // No Content-Type header; fetch adds boundary for FormData automatically
        body: formData,
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.alerts.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 401) {
          throw new Error("Unauthorized. Please login again.");
        }
        throw new Error("Failed to create alert");
      }

      return api.alerts.create.responses[201].parse(await res.json());
    },
    onSuccess: (data) => {
      toast({
        title: "Alert Broadcasted",
        description: `${data.message}. SMS sent to ${data.notifiedCount} citizens in the area.`,
      });
    },
    onError: (error) => {
      toast({
        title: "Alert Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
