import Link from "next/link";

export function Menu() {
  return (
    <ul>
      <li>
        <a href="/mpa/counter.html">MPA Counter</a>
      </li>
      <li>
        <a href="/mpa/blank.html">MPA Blank</a>
      </li>
      <li>
        <Link href="/counter">SPA Counter</Link>
      </li>
      <li>
        <Link href="/">SPA Blank</Link>
      </li>
    </ul>
  );
}
