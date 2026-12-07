# Team Engineering Wiki

Welcome to the team's technical knowledge base. This wiki captures our **manufacturing processes**, **testing procedures**, and **lessons learned** across every vehicle subsystem so knowledge carries forward season to season.

## Subsystem Categories

<div class="wiki-grid" markdown>

<div class="wiki-card" markdown>
### [Structures](structures/index.md)
Primary vehicle structure, driver controls, braking systems, and composite manufacturing.

- [Chassis](structures/chassis/index.md)
- [Steering](structures/steering/index.md)
- [Brakes](structures/brakes/index.md)
- [Composites](structures/composites/index.md)
</div>

<div class="wiki-card" markdown>
### [Vehicle Dynamics](vehicle-dynamics/index.md)
Tire contact patch management, suspension kinematics, and aerodynamic downforce packages.

- [Suspension](vehicle-dynamics/suspension/index.md)
- [Aerodynamics](vehicle-dynamics/aerodynamics/index.md)
</div>

<div class="wiki-card" markdown>
### [Powertrain](powertrain/index.md)
Torque generation, air/fuel management, exhaust routing, shifting, and final drive.

- [Drivetrain](powertrain/drivetrain/index.md)
- [Engine](powertrain/engine/index.md)
- [Intake](powertrain/intake/index.md)
- [Exhaust](powertrain/exhaust/index.md)
- [Shifting](powertrain/shifting/index.md)
</div>

<div class="wiki-card" markdown>
### [Electronics](electronics/index.md)
Electrical architecture, sensor integration, power distribution, and harness reliability.

- [Wiring Harness](electronics/wiring-harness/index.md)
</div>

</div>

## How to Contribute

1. Locate the relevant subsystem folder under `docs/<category>/<subsystem>/`.
2. Add or edit a Markdown (`.md`) page using the standard **Process** or **Lessons Learned** structure.
3. Register any new page under `nav:` in `mkdocs.yml`.
4. Open a Pull Request—merging to `main` automatically deploys to GitHub Pages.
