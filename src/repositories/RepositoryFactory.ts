import { ITaskRepository } from './ITaskRepository';
import { MongoTaskRepository } from './MongoTaskRepository';

export type DatabaseType = 'mongodb' | 'postgres' | 'mysql';


export class RepositoryFactory {
  // Create a task repository based on database type
  static createTaskRepository(dbType: DatabaseType = 'mongodb'): ITaskRepository {
    switch (dbType.toLowerCase()) {
      case 'mongodb':
        return new MongoTaskRepository();
      
      // Easy to extend for other databases with TypeScript interfaces
      // case 'postgres':
      //   return new PostgresTaskRepository();
      
      default:
        throw new Error(`Unsupported database type: ${dbType}`);
    }
  }
}

