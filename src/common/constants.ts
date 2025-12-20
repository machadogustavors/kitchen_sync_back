export const REPOSITORY_TOKENS = {
  RESTAURANT: Symbol('RestaurantRepository'),
  MENU_ITEM: Symbol('MenuItemRepository'),
  ORDER: Symbol('OrderRepository'),
  PAYMENT: Symbol('PaymentRepository'),
  CUSTOMER: Symbol('CustomerRepository'),
  INVENTORY: Symbol('InventoryRepository'),
  NOTIFICATION: Symbol('NotificationRepository'),
  ANALYTICS: Symbol('AnalyticsRepository'),
  USER: Symbol('UserRepository'),
};

export const SERVICES_TOKENS = {
  PAYMENT_GATEWAY: Symbol('PaymentGateway'),
  NOTIFICATION_CHANNEL: Symbol('NotificationChannel'),
};
