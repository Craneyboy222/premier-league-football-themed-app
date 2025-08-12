import React from 'react';

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <head>
        <title>Premier League App</title>
        <meta name="description" content="Live Premier League updates and statistics." />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
};

export default RootLayout;