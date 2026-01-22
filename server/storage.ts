import { 
  type Citizen, type InsertCitizen, 
  type Alert, type InsertAlert 
} from "@shared/schema";

export interface IStorage {
  createCitizen(citizen: InsertCitizen): Promise<Citizen>;
  getCitizensByState(state: string): Promise<Citizen[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  getAlert(id: number): Promise<Alert | undefined>;
  validateAdminKey(key: string): boolean;
  setAdminAuthenticated(sessionId: string, authenticated: boolean): void;
  isAdminAuthenticated(sessionId: string): boolean;
}

export class MemStorage implements IStorage {
  private citizens: Map<number, Citizen>;
  private alerts: Map<number, Alert>;
  private adminSessions: Set<string>;
  private citizenIdCounter: number;
  private alertIdCounter: number;

  constructor() {
    this.citizens = new Map();
    this.alerts = new Map();
    this.adminSessions = new Set();
    this.citizenIdCounter = 1;
    this.alertIdCounter = 1;
  }

  async createCitizen(insertCitizen: InsertCitizen): Promise<Citizen> {
    const id = this.citizenIdCounter++;
    const citizen: Citizen = { ...insertCitizen, id };
    this.citizens.set(id, citizen);
    return citizen;
  }

  async getCitizensByState(state: string): Promise<Citizen[]> {
    return Array.from(this.citizens.values()).filter(
      (c) => c.state === state
    );
  }

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const id = this.alertIdCounter++;
    const alert: Alert = { ...insertAlert, id };
    this.alerts.set(id, alert);
    return alert;
  }

  async getAlert(id: number): Promise<Alert | undefined> {
    return this.alerts.get(id);
  }

  validateAdminKey(key: string): boolean {
    const adminKey = process.env.ADMIN_KEY || "admin123";
    return key === adminKey;
  }

  setAdminAuthenticated(sessionId: string, authenticated: boolean): void {
    if (authenticated) {
      this.adminSessions.add(sessionId);
    } else {
      this.adminSessions.delete(sessionId);
    }
  }

  isAdminAuthenticated(sessionId: string): boolean {
    return this.adminSessions.has(sessionId);
  }
}

import { AzureStorage } from "./azureStorage";
export const storage = new AzureStorage();

