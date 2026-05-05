export interface NotificationPayload {
  id: string;
  message: string;
  timestamp: string;
  metadata?: Record<string, any>;
}
