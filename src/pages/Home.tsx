import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div>
			<h1>VaultX</h1>

			<p>
				A modular multisig treasury management starter for DAOs. VaultX is built
				around granular, role-based execution paths, customizable time-locks, and
				a contract structure that stays auditable as governance grows.
			</p>

			<p>
				This scaffold keeps the example UI functional while the treasury contract
				surface evolves.{" "}
				<Link
					to="https://github.com/rayvorden/vault-x"
					className="Link Link--primary"
					target="_blank"
				>
					View the repository
				</Link>
			</p>
		</div>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Project Focus
			</h2>

			<p>
				VaultX is intended for modular governance modules, access-control
				hardening, and treasury operations that can be reasoned about by auditors
				and contributors alike.
			</p>

			<GuessTheNumber />

			<p>
				Use the scaffold&apos;s explorer tools to validate wallet connectivity and
				contract interactions while treasury modules are added.
			</p>
		</Card>

		<Card>
			<h2>
				<Icon.Code02 size="lg" />
				What We Are Building
			</h2>

			<ol>
				<li>
					Multisig proposal flows with clear approval and execution boundaries
				</li>
				<li>
					Role-based access control for operators, approvers, and treasury admins
				</li>
				<li>
					Configurable time-locks for sensitive treasury actions and module
					changes
				</li>
				<li>
					Future dashboard integrations for treasury visibility and governance
					oversight
				</li>
			</ol>

			<p>
				The existing scaffold remains a safe place to iterate on UI wiring and
				contract explorer flows before treasury-specific modules land.
			</p>
		</Card>

		<section>
			<Card>
				<Icon.Code02 size="lg" />
				<p>
					Inspect the scaffold contract surface with the
					<Link to="/debug" className="Link Link--primary">
						Contract Explorer
					</Link>
				</p>
			</Card>

			<Card>
				<Icon.SearchLg size="lg" />
				<p>
					Browse local transactions with the
					<Link to={labPrefix()} className="Link Link--primary">
						Transaction Explorer
					</Link>
					while the treasury modules are under construction.
				</p>
			</Card>
		</section>

		<Card>
			<h2>
				<Icon.BookOpen01 size="lg" />
				Contributor Flow
			</h2>

			<p>
				Open a scoped issue, describe the governance or security impact, and keep
				the implementation narrow enough to audit. New work should follow the
				copy-paste Wave template in <code>WAVE.md</code>.
			</p>

			<nav>
				<Link to="/debug">
					<Button variant="tertiary" size="md">
						Open explorer
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
				<Link to="https://github.com/rayvorden/vault-x" target="_blank">
					<Button variant="tertiary" size="md">
						Repository
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
			</nav>
		</Card>
	</div>
)

export default Home
