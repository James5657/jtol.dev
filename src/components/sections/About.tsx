export default function About() {
	return (
		<section
			className="panel section-grid"
			id="about"
			style={{ gridTemplateColumns: "1fr", gap: "0.5rem" }}
		>
			<div>
				<p className="section-label">About</p>
				<h2>Building the foundation for a software engineering career.</h2>
			</div>
			<p className="section-body" style={{ fontWeight: 500 }}>
				I recently graduated from The University of Texas at Dallas with a
				Bachelor of Science in Computer Science. I am pursuing software
				engineering opportunities where I can contribute to meaningful products,
				collaborate with talented teams, and continue growing as an engineer. I
				am particularly interested in building reliable, intuitive applications,
				solving complex problems, and transforming ideas into practical,
				well-engineered solutions.
			</p>
		</section>
	);
}
