export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Simple Stylish Project</title>
      </head>
      <body>
        <header>✨ Stylish Project ✨</header>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <main>{children}</main>
        <footer>© 2025 Stylish Project | All Rights Reserved</footer>
      </body>
    </html>
  );
}
