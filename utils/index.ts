export function createPageUrl(page: string): string {
  // Next.js App Router paths
  const routes: Record<string, string> = {
    'product': '/product',
    'home': '/',
  };
  
  return routes[page.toLowerCase()] || `/${page.toLowerCase()}`;
}


