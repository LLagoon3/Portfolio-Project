import { registerAs } from '@nestjs/config';
import { join } from 'node:path';
import { mysqlConnectionExtra } from './mysql-connection-options';

const isCompiled = __filename.endsWith('.js');
const srcExt = isCompiled ? 'js' : 'ts';

export default registerAs('database', () => ({
  type: 'mysql' as const,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '3307', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  extra: mysqlConnectionExtra(process.env.DB_SERVER_PUBLIC_KEY_BASE64),
  autoLoadEntities: true,
  synchronize: false,
  migrations: [join(__dirname, '..', 'database', 'migrations', `*.${srcExt}`)],
  migrationsRun: true,
}));
