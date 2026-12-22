import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    env: { MONGODB_URI: 'mongodb://localhost:27017/my-trek-nepal-test' },
    // The specs share one test database.
    fileParallelism: false,
    include: ['**/*.e2e-spec.ts'],
  },
});
