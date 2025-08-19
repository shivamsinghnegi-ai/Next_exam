import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1> Test Page</h1>

        <li><Link href="/MuiRoutes/drawer">/mui/drawer</Link></li>
        <li><Link href="/MuiRoutes/button">/mui/button</Link></li>
        <li><Link href="/MuiRoutes/card">/mui/card</Link></li>
        <li><Link href="/MuiRoutes/dialog">/mui/dialog</Link></li>
        <li><Link href="/MuiRoutes/typography">/mui/typography</Link></li>
        <li><Link href="/MuiRoutes/navigation/appbar">/mui/navigation/appbar</Link></li>
        <li><Link href="/MuiRoutes/navigation/tabs">/mui/navigation/tabs</Link></li>
        <li><Link href="/profile/jenil">/profile/jenil</Link></li>
        <li><Link href="/blog/101">/blog/101</Link></li>

    </div>
  );
}