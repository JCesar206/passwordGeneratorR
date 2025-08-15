import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
	const year = new Date().getFullYear();
	return (
		<footer className="w-full border-t bg-gray-950 text-white sticky bottom-0">
			<div className="max-w-4xl mx-auto px-4 py-4 flex flex-col items-center gap-2">
				<div className="flex items-center gap-5">
					<a href="https://github.com/JCesar206" target="_blank" rel="noopener noreferrer">
						<FaGithub className="hover:text-blue-500" size={20} />
					</a>
					<a href="https://www.linkedin.com/in/jcesar206" target="_blank" rel="noopener noreferrer">
						<FaLinkedin className="hover:text-blue-500" size={20} />
					</a>
					<a href="mailto:jcesar206@hotmail.com">
						<FaEnvelope className="hover:text-blue-500" size={20} />
					</a>
				</div>
				<p className="text-sm text-white text-center font-semibold">
					&copy; {year} Password Generator V 1.0 JulyDevops. Todos los derechos reservados.
				</p>
			</div>
		</footer>
	);
}