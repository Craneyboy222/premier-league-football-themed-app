
export interface SecurityEvent {
  timestamp: Date;
  event: string;
  userId?: number;
  ipAddress: string;
}
