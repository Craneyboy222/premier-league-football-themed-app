/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 50, // Maximum number of event listeners
  retryAttempts: 3, // Number of retry attempts for failed events
  retryDelay: 5000, // Delay in milliseconds between retry attempts
  logEvents: true, // Log event processing details
  secureEvents: true // Ensure event data is encrypted
};