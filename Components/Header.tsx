import Link from "next/link";
import {useRouter} from "next/navigation";

export default function Header() {
  
	const navigate = useRouter();

	return (
		<header>
			<nav aria-label="Main navigation">
				<Link href="/">Home</Link>
				<Link href="/about">About</Link>
				<Link href="/contact">Contact</Link>
				<button onClick={()=>navigate.push("/login")}>Login</button>
			</nav>
		</header>
	);
}
