import { spawnSync } from 'node:child_process';

const required = ['S3_BUCKET_NAME', 'CLOUDFRONT_DISTRIBUTION_ID'];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  process.exit(1);
}

const run = (command, args) => {
  const result = spawnSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
};

run('npm', ['run', 'build']);
run('aws', [
  's3',
  'sync',
  'dist/',
  `s3://${process.env.S3_BUCKET_NAME}/`,
  '--delete',
  '--cache-control',
  'max-age=86400'
]);
run('aws', [
  'cloudfront',
  'create-invalidation',
  '--distribution-id',
  process.env.CLOUDFRONT_DISTRIBUTION_ID,
  '--paths',
  '/*'
]);

