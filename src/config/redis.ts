import Redis from 'ioredis';
import config from './index';

// Used for: refresh-token / session blacklisting, caching dashboard
// aggregates (WIP/Demand), and rate-limiting.
const redisClient = new Redis(config.redis_url);

redisClient.on('connect', () => {
  // eslint-disable-next-line no-console
  console.log('✅ Redis connected');
});

redisClient.on('error', (error: Error) => {
  // eslint-disable-next-line no-console
  console.error('❌ Redis connection error:', error.message);
});

export default redisClient;
