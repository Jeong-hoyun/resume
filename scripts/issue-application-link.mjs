import { applications } from '../content/applications/index.mjs';
import { applicationId, issueApplicationToken } from '../content/applications/links.mjs';

try {
  const [id, siteUrl, days = '14', ...extra] = process.argv.slice(2);
  const application = applications.find(entry => applicationId(entry) === id);
  if (!application || !siteUrl || !/^[1-9]\d{0,2}$/.test(days) || extra.length) {
    const ids = applications.map(applicationId).join(', ');
    throw new Error(`Usage: npm run apply:link -- <application-id> <site-url> [days]\nApplication IDs: ${ids}`);
  }

  const url = new URL(siteUrl);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Use the HTTPS site origin without a path, query, or fragment');
  }
  const expiresAt = Math.floor(Date.now() / 1000) + Number(days) * 86400;
  const token = issueApplicationToken(application, expiresAt, process.env.APPLICATION_SIGNING_KEY);
  console.log(new URL(`/apply/${token}`, url).href);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
