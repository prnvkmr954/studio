import React from 'react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-center px-4">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} Pranav Kumar Verma. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
