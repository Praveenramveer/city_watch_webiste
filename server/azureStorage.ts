import { CosmosClient } from "@azure/cosmos";
import {
  type Citizen,
  type InsertCitizen,
  type Alert,
  type InsertAlert,
} from "@shared/schema";
import { IStorage } from "./storage";

const endpoint = process.env.COSMOS_ENDPOINT!;
const key = process.env.COSMOS_KEY!;
const databaseId = process.env.COSMOS_DB!;
const containerId = process.env.COSMOS_CONTAINER!;

const client = new CosmosClient({ endpoint, key });
const container = client.database(databaseId).container(containerId);

/**
 * Cosmos DB requires `id` as string.
 * We keep a separate internal type for Cosmos.
 */
type CosmosCitizen = InsertCitizen & {
  id: string;
};

export class AzureStorage implements IStorage {
  // ===============================
  // CITIZEN METHODS
  // ===============================

  async createCitizen(insertCitizen: InsertCitizen): Promise<Citizen> {
    const cosmosCitizen: CosmosCitizen = {
      id: Date.now().toString(), // string ID for Cosmos
      ...insertCitizen,
    };

    await container.items.create(cosmosCitizen);

    // Convert back to app Citizen (number ID)
    return {
      ...insertCitizen,
      id: Number(cosmosCitizen.id),
    } as Citizen;
  }

  async getCitizensByState(state: string): Promise<Citizen[]> {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.state = @state",
      parameters: [{ name: "@state", value: state }],
    };

    const { resources } = await container.items
      .query<CosmosCitizen>(querySpec)
      .fetchAll();

    // Spread everything safely, only convert ID
    return resources.map((c) => ({
      ...c,
      id: Number(c.id),
    })) as Citizen[];
  }

  // ===============================
  // ALERT METHODS (MVP MODE)
  // ===============================

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    return {
      id: Date.now(),
      ...insertAlert,
    };
  }

  async getAlert(): Promise<Alert | undefined> {
    return undefined;
  }

  // ===============================
  // ADMIN METHODS
  // ===============================

  validateAdminKey(key: string): boolean {
    const adminKey = process.env.ADMIN_KEY || "533002";
    return key === adminKey;
  }

  setAdminAuthenticated(): void {}

  isAdminAuthenticated(): boolean {
    return true;
  }
}
