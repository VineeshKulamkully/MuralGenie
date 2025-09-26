import { ThemeProvider } from '../ThemeProvider';

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-4">
        <h3 className="font-medium">Theme Provider Active</h3>
        <p className="text-sm text-muted-foreground">Theme switching enabled</p>
      </div>
    </ThemeProvider>
  );
}