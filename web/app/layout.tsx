import './globals.css';
export const metadata = { title: 'Zescher', description: 'Lean MVP Storefront' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>
    <header><a href="/" style={{fontWeight:700}}>Zescher</a><nav style={{float:'right'}}><a href="/cart">Cart</a> | <a href="/admin">Admin</a></nav></header>
    <main style={{padding:'16px', maxWidth: 980, margin:'0 auto'}}>{children}</main>
    <footer>© {new Date().getFullYear()} Zescher</footer>
  </body></html>);
}
