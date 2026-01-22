import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { User, MapPin, Calendar, Phone, FileText } from "lucide-react";
import { useParams } from "wouter";
import { type Alert } from "@shared/schema";

export default function ViewPhoto() {
  const { id } = useParams();
  const { data: alert, isLoading, error } = useQuery<Alert>({
    queryKey: [`/api/alerts/${id}`],
  });

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (error || !alert) return <div className="flex items-center justify-center min-h-screen">Alert not found</div>;

  return (
    <div className="min-h-screen bg-secondary/30">
      <Navigation />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-border">
          <div className="aspect-square bg-secondary relative">
            <img 
              src={alert.photoUrl} 
              alt={alert.missingPersonName} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              MISSING
            </div>
          </div>
          
          <div className="p-8 space-y-6">
            <div>
              <h1 className="text-3xl font-bold font-display text-foreground mb-1">
                {alert.missingPersonName}
              </h1>
              <p className="text-muted-foreground">{alert.age} years • {alert.gender}</p>
            </div>

            <div className="grid gap-4">
              <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Last Seen</p>
                  <p className="font-medium">{alert.lastSeenLocation}, {alert.state}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                <FileText className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Description</p>
                  <p className="font-medium whitespace-pre-wrap">{alert.description}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-rose-50 border border-rose-100 rounded-xl">
                <Phone className="w-5 h-5 text-rose-600 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-rose-700 uppercase tracking-wider">Contact if Found</p>
                  <p className="text-lg font-bold text-rose-900">{alert.contactNumber}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
