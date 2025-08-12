import { DatabaseService } from './DatabaseService';
import { seeds } from '../lib/seeds';

export class SeedingService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  public async seedDatabase(): Promise<void> {
    for (const seed of seeds) {
      try {
        await this.dbService.query(seed.query);
        console.log(`Seed ${seed.name} applied successfully`);
      } catch (err) {
        console.error(`Failed to apply seed ${seed.name}`, err);
        throw err;
      }
    }
  }
}
