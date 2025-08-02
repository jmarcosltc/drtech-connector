import Firebird from 'node-firebird';

export const getConnection = (config: { host: string, port: string, database: string, user: string, password: string }): Promise<Firebird.Database> => {
  if (!config) {
    throw new Error('No configuration provided');
  }

  const options: Firebird.Options = {
    host: config.host || '127.0.0.1',
    port: parseInt(config.port || '3050', 10),
    database: config.database,
    user: config.user,
    password: config.password,
    lowercase_keys: false,
    role: null,
    pageSize: 4096,
    wirecrypt: true
  };

  return new Promise((resolve, reject) => {
    Firebird.attach(options, (err, db) => {
      if (err) reject(err);
      else resolve(db);
    });
  });
};
