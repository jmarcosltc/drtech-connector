import { getConnection } from './database/connection';

export const executeQuery = async (sql: string, config: { host: string, port: string, database: string, user: string, password: string }): Promise<any> => {
    
  const db = await getConnection(config);

  return new Promise((resolve, reject) => {
    db.query(sql, [], (err, result) => {
      db.detach();
      if (err) reject(err);
      else resolve(result);
    });
  });
};
