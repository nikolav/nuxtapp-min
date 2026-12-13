declare module "#app" {
  interface PageMeta {
    context?: {
      title?: string;
      description?: string;
      [key: string]: any;
    };
  }
}

// ensure 'import/export' exists when augmenting a type
export {};
