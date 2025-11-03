import mongoose from 'mongoose';

class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connection: typeof mongoose | null = null;

  private constructor() {}

  static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  async connect(uri: string): Promise<typeof mongoose> {
    if (this.connection) {
      return this.connection;
    }

    try {
      this.connection = await mongoose.connect(uri);

      console.log('MongoDB Connected Successfully');
      
      mongoose.connection.on('error', (err: Error) => {
        console.error('MongoDB connection error:', err);
      });

      mongoose.connection.on('disconnected', () => {
        console.log('MongoDB disconnected');
      });

      return this.connection;
    } catch (error) {
      console.error('MongoDB connection failed:', (error as Error).message);
      process.exit(1);
    }
  }

  async disconnect(): Promise<void> {
    if (this.connection) {
      await mongoose.disconnect();
      this.connection = null;
      console.log('MongoDB disconnected');
    }
  }
}

export default DatabaseConnection.getInstance();

