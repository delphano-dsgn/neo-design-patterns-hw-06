export function withTimestamp(
  target: any, 
  propertyKey: string, 
  descriptor: TypedPropertyDescriptor<(message: string) => void>
) {
  const originalMethod = descriptor.value;

  if (originalMethod) {
    descriptor.value = function (message: string) {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      
      const timestamp = `[${year}-${month}-${day} ${hours}:${minutes}:${seconds}]`;
      const modifiedMessage = `${timestamp} ${message}`;
      
      return originalMethod.apply(this, [modifiedMessage]);
    };
  }

  return descriptor;
}

export function uppercase(
  target: any, 
  propertyKey: string, 
  descriptor: TypedPropertyDescriptor<(message: string) => void>
) {
  const originalMethod = descriptor.value;

  if (originalMethod) {
    descriptor.value = function (message: string) {
      const modifiedMessage = message.toUpperCase();
      return originalMethod.apply(this, [modifiedMessage]);
    };
  }

  return descriptor;
}