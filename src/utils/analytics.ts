/* Analytics utilities */
import { Analytics } from 'analytics-node';

const analytics = new Analytics('YOUR_WRITE_KEY');

export function trackEvent(userId: string, event: string, properties: object = {}): void {
  analytics.track({
    userId,
    event,
    properties
  });
}

export function identifyUser(userId: string, traits: object = {}): void {
  analytics.identify({
    userId,
    traits
  });
}