import type { Paper } from './types';

// Final written exams (MAKAUT end-semester pattern; subject name comes from content/site.ts). Questions only: the answer key is kept outside this repo.
const A = { title: 'Group A (Very Short Answer Type Questions)', instructions: String.raw`Answer all questions. Each question carries 1 mark. For multiple-choice questions, write the correct option. $1 \times 10 = 10$` };
const B = { title: 'Group B (Short Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 5 marks. $5 \times 3 = 15$` };
const C = { title: 'Group C (Long Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 15 marks; marks for each part are shown in brackets. $15 \times 3 = 45$` };
const q = (marks: number) => (text: string) => ({ text, marks });
const a = q(1), b = q(5), c = q(15);

const papers: Paper[] = [
  {
    id: 'paper-1',
    title: 'Final exam 1',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`The bond order of $\ce{O2}$ is (a) $1$ (b) $2$ (c) $2.5$ (d) $3$`),
        a(String.raw`For a particle in a one-dimensional box, the energy of level $n$ is proportional to (a) $n$ (b) $n^2$ (c) $\frac{1}{n}$ (d) $\sqrt{n}$`),
        a(String.raw`What is $\Delta U$ for the isothermal reversible expansion of an ideal gas?`),
        a(String.raw`According to the third law, the entropy of a perfect crystal at $0\ \text{K}$ is (a) zero (b) infinite (c) negative (d) equal to $R$`),
        a(String.raw`Given $E^\circ(\ce{Zn^2+}/\ce{Zn}) = -0.76\ \text{V}$ and $E^\circ(\ce{Cu^2+}/\ce{Cu}) = +0.34\ \text{V}$, find the standard EMF of the Daniell cell.`),
        a(String.raw`The electrode whose standard potential is taken as $0\ \text{V}$ by convention is (a) the standard hydrogen electrode (b) the calomel electrode (c) the glass electrode (d) the silver–silver chloride electrode`),
        a(String.raw`Temporary hardness of water is caused by (a) bicarbonates of calcium and magnesium (b) chlorides of calcium and magnesium (c) sulphates of calcium and magnesium (d) sodium chloride`),
        a(String.raw`Caustic embrittlement in boilers is caused mainly by (a) a high concentration of $\ce{NaOH}$ (b) dissolved $\ce{O2}$ (c) suspended clay (d) dissolved $\ce{CO2}$`),
        a(String.raw`A solution transmits $10\%$ of the incident light. Find its absorbance.`),
        a(String.raw`The unit of molar absorptivity $\varepsilon$ is (a) $\text{L mol}^{-1}\,\text{cm}^{-1}$ (b) $\text{mol L}^{-1}$ (c) $\text{cm}^{-1}$ (d) it has no unit`),
      ] },
      { ...B, questions: [
        b(String.raw`An electron is confined in a one-dimensional box of length $0.80\ \text{nm}$. Calculate the energies of the first two levels (in J, and $E_1$ also in eV) and the wavelength of light absorbed in the $n = 1 \to 2$ transition. ($h = 6.626 \times 10^{-34}\ \text{J s}$, $m_e = 9.109 \times 10^{-31}\ \text{kg}$, $c = 3.0 \times 10^{8}\ \text{m s}^{-1}$, $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$)`),
        b(String.raw`Draw the molecular orbital energy diagrams of $\ce{N2}$ and $\ce{O2}$. Calculate the bond order of each and explain why $\ce{O2}$ is paramagnetic while $\ce{N2}$ is diamagnetic.`),
        b(String.raw`$2$ mol of an ideal gas expand isothermally and reversibly at $300\ \text{K}$ from $10\ \text{L}$ to $20\ \text{L}$. Calculate $w$, $q$, $\Delta U$, $\Delta H$ and $\Delta S$ for the gas. ($R = 8.314\ \text{J mol}^{-1}\,\text{K}^{-1}$; take $w$ as work done on the gas.)`),
        b(String.raw`Calculate the EMF at $298\ \text{K}$ of the cell $\ce{Zn}\,|\,\ce{Zn^2+}(0.001\ \text{M})\,\|\,\ce{Cu^2+}(0.1\ \text{M})\,|\,\ce{Cu}$ and the free energy change of the cell reaction. ($E^\circ_{\text{cell}} = 1.10\ \text{V}$, $\frac{2.303RT}{F} = 0.0591\ \text{V}$, $F = 96485\ \text{C mol}^{-1}$)`),
        b(String.raw`What are scale and sludge in boilers? How are they formed, what harm do they cause, and how can they be prevented? Also explain priming and foaming.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) Write the time-independent Schrödinger equation for a particle in a one-dimensional box of length $L$ and solve it to obtain the allowed energies and normalised wave functions. State the physical meaning of $\psi$ and $\psi^2$. [8] (b) Using molecular orbital theory, find the bond orders of $\ce{O2+}$, $\ce{O2}$, $\ce{O2-}$ and $\ce{O2^2-}$. Arrange them in order of increasing bond length and state the magnetic nature of each. [7]`),
        c(String.raw`(a) State the first law of thermodynamics. $1$ mol of an ideal monatomic gas is heated at constant pressure from $300\ \text{K}$ to $400\ \text{K}$. Calculate $q$, $w$, $\Delta U$ and $\Delta H$. ($C_V = \frac32 R$, $R = 8.314\ \text{J mol}^{-1}\,\text{K}^{-1}$; take $w$ as work done on the gas.) [8] (b) Define entropy and state the second law of thermodynamics. Calculate the entropy change when $36\ \text{g}$ of ice melts at $0\,^\circ\text{C}$ ($273\ \text{K}$). ($\Delta H_{\text{fus}} = 6.01\ \text{kJ mol}^{-1}$, molar mass of water $= 18\ \text{g mol}^{-1}$) [7]`),
        c(String.raw`(a) Derive the Nernst equation for a single electrode. Calculate the potential of a copper electrode dipped in $0.001\ \text{M}$ $\ce{Cu^2+}$ solution at $298\ \text{K}$. ($E^\circ(\ce{Cu^2+}/\ce{Cu}) = +0.34\ \text{V}$, $\frac{2.303RT}{F} = 0.0591\ \text{V}$) [7] (b) For the cell $\ce{Zn}\,|\,\ce{Zn^2+}(1\ \text{M})\,\|\,\ce{Ag+}(1\ \text{M})\,|\,\ce{Ag}$, write the cell reaction and calculate $E^\circ_{\text{cell}}$, $\Delta G^\circ$ and the equilibrium constant at $298\ \text{K}$. ($E^\circ(\ce{Zn^2+}/\ce{Zn}) = -0.76\ \text{V}$, $E^\circ(\ce{Ag+}/\ce{Ag}) = +0.80\ \text{V}$, $F = 96485\ \text{C mol}^{-1}$, $R = 8.314\ \text{J mol}^{-1}\,\text{K}^{-1}$) [8]`),
        c(String.raw`(a) A water sample contains, per litre: $\ce{Ca(HCO3)2} = 24.3\ \text{mg}$, $\ce{Mg(HCO3)2} = 21.9\ \text{mg}$, $\ce{CaSO4} = 6.8\ \text{mg}$, $\ce{MgCl2} = 28.5\ \text{mg}$ and $\ce{NaCl} = 5.85\ \text{mg}$. Calculate the temporary, permanent and total hardness in ppm of $\ce{CaCO3}$ equivalents. (Molar masses in $\text{g mol}^{-1}$: $\ce{Ca(HCO3)2}$ 162, $\ce{Mg(HCO3)2}$ 146, $\ce{CaSO4}$ 136, $\ce{MgCl2}$ 95, $\ce{CaCO3}$ 100) [8] (b) Explain caustic embrittlement and boiler corrosion, with reactions, and state how each is prevented. [7]`),
        c(String.raw`(a) State and derive the Beer–Lambert law. A $2.0 \times 10^{-4}\ \text{M}$ solution in a $1\ \text{cm}$ cell transmits $40\%$ of the incident light. Calculate its absorbance and molar absorptivity, and the concentration that would give an absorbance of $0.60$ in the same cell. [8] (b) Describe the types of electronic transitions seen in UV–visible spectroscopy. Explain the terms chromophore, auxochrome, bathochromic shift and hypsochromic shift with one example each. [7]`),
      ] },
    ],
  },
  {
    id: 'paper-2',
    title: 'Final exam 2',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`In an octahedral crystal field, the $e_g$ orbitals raised in energy are (a) $d_{x^2-y^2}$ and $d_{z^2}$ (b) $d_{xy}$, $d_{yz}$ and $d_{xz}$ (c) $d_{xy}$ and $d_{x^2-y^2}$ (d) $d_{z^2}$ and $d_{xz}$`),
        a(String.raw`How many radial nodes does a $3p$ orbital have?`),
        a(String.raw`A reaction is spontaneous at all temperatures if (a) $\Delta H < 0$, $\Delta S > 0$ (b) $\Delta H > 0$, $\Delta S < 0$ (c) $\Delta H < 0$, $\Delta S < 0$ (d) $\Delta H > 0$, $\Delta S > 0$`),
        a(String.raw`The unit of the rate constant of a first-order reaction is (a) $\text{mol L}^{-1}\,\text{s}^{-1}$ (b) $\text{s}^{-1}$ (c) $\text{L mol}^{-1}\,\text{s}^{-1}$ (d) $\text{mol}^{-1}$`),
        a(String.raw`Calculate $\Delta G$ at $300\ \text{K}$ for a process with $\Delta H = 10\ \text{kJ mol}^{-1}$ and $\Delta S = 40\ \text{J mol}^{-1}\,\text{K}^{-1}$.`),
        a(String.raw`$\Lambda_m^\circ$ of a weak electrolyte such as $\ce{CH3COOH}$ is obtained using (a) Kohlrausch's law of independent migration of ions (b) Faraday's laws (c) Ohm's law (d) the Nernst equation`),
        a(String.raw`A common cathode material in a lithium-ion cell is (a) $\ce{LiCoO2}$ (b) graphite (c) $\ce{Zn}$ (d) $\ce{PbO2}$`),
        a(String.raw`Name the monomer of PVC.`),
        a(String.raw`The $\ce{C=O}$ stretching band in IR spectra appears near (a) $1700\ \text{cm}^{-1}$ (b) $3300\ \text{cm}^{-1}$ (c) $2200\ \text{cm}^{-1}$ (d) $700\ \text{cm}^{-1}$`),
        a(String.raw`Precision of a set of measurements means (a) closeness of the results to one another (b) closeness of the mean to the true value (c) the number of significant figures (d) the size of the systematic error`),
      ] },
      { ...B, questions: [
        b(String.raw`Explain the splitting of $d$ orbitals in an octahedral crystal field. $\ce{[Ti(H2O)6]^3+}$ absorbs light of wavelength $500\ \text{nm}$. Calculate $\Delta_o$ in $\text{cm}^{-1}$ and in $\text{kJ mol}^{-1}$, and explain why the complex looks purple. ($h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^{8}\ \text{m s}^{-1}$, $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$)`),
        b(String.raw`For $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$, $\Delta H^\circ = -92.4\ \text{kJ}$ and $\Delta S^\circ = -198.3\ \text{J K}^{-1}$. Calculate $\Delta G^\circ$ at $298\ \text{K}$, say whether the reaction is spontaneous, and find the temperature above which it stops being spontaneous.`),
        b(String.raw`The rate constant of a reaction doubles when the temperature rises from $300\ \text{K}$ to $310\ \text{K}$. Calculate the activation energy. ($R = 8.314\ \text{J mol}^{-1}\,\text{K}^{-1}$)`),
        b(String.raw`Describe the construction and working of a lithium-ion battery, with the electrode reactions during discharge. Give two advantages over a lead–acid battery.`),
        b(String.raw`Describe the ion-exchange (demineralisation) process of water softening, with reactions for the cation and anion exchangers and for their regeneration.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) Distinguish between atomic and molecular orbitals. Explain the LCAO method and the formation of bonding and antibonding orbitals. Draw the MO diagrams of $\ce{H2}$ and $\ce{He2}$ and explain why $\ce{He2}$ does not exist. [7] (b) Explain high-spin and low-spin complexes. For a $d^6$ ion in an octahedral field, calculate the crystal-field stabilisation energy (in units of $\Delta_o$) for the weak-field and strong-field cases, and the spin-only magnetic moment in each case. [8]`),
        c(String.raw`(a) Show that $\Delta G < 0$ is the condition for spontaneity at constant temperature and pressure. For a reaction, $\Delta G^\circ = -20.0\ \text{kJ mol}^{-1}$ at $298\ \text{K}$. Calculate its equilibrium constant. ($R = 8.314\ \text{J mol}^{-1}\,\text{K}^{-1}$) [7] (b) Write the Arrhenius equation and explain activation energy with an energy profile diagram. The rate constant of a first-order reaction is $2.0 \times 10^{-3}\ \text{s}^{-1}$ at $300\ \text{K}$ and $7.0 \times 10^{-3}\ \text{s}^{-1}$ at $320\ \text{K}$. Calculate the activation energy and the pre-exponential factor $A$. [8]`),
        c(String.raw`(a) Define specific conductance, equivalent conductance and molar conductance. Explain how molar conductance varies with dilution for strong and weak electrolytes. [7] (b) A conductivity cell filled with $0.01\ \text{M}$ $\ce{KCl}$ ($\kappa = 1.413 \times 10^{-3}\ \text{S cm}^{-1}$) has a resistance of $150\ \Omega$. The same cell filled with $0.01\ \text{M}$ $\ce{CH3COOH}$ has a resistance of $1300\ \Omega$. Calculate the cell constant, the molar conductivity of the acid, its degree of dissociation and its dissociation constant. ($\lambda^\circ(\ce{H+}) = 349.8$, $\lambda^\circ(\ce{CH3COO-}) = 40.9\ \text{S cm}^2\,\text{mol}^{-1}$) [8]`),
        c(String.raw`(a) What are conducting polymers? Explain how polyacetylene is made conducting by p-type and n-type doping, and give two applications. [6] (b) What are biodegradable polymers? Give two examples with their uses. [4] (c) An exhausted zeolite softener was regenerated with $15\ \text{L}$ of $\ce{NaCl}$ solution containing $120\ \text{g L}^{-1}$ of $\ce{NaCl}$. The softener had softened $5000\ \text{L}$ of hard water. Calculate the hardness of the water in ppm. ($\ce{NaCl}$ = $58.5\ \text{g mol}^{-1}$, $\ce{CaCO3}$ = $100\ \text{g mol}^{-1}$) [5]`),
        c(String.raw`(a) State the principle of IR spectroscopy and the condition for a vibration to be IR active. Find the number of fundamental vibrational modes of $\ce{CO2}$ and $\ce{H2O}$, and name the IR-inactive mode of $\ce{CO2}$. [7] (b) Distinguish between accuracy and precision, and between systematic and random errors. Five titrations gave $10.12$, $10.15$, $10.10$, $10.14$ and $10.09\ \text{mL}$; the true value is $10.00\ \text{mL}$. Calculate the mean, the absolute error, the relative error (%) and the standard deviation, and comment on the accuracy and precision. [8]`),
      ] },
    ],
  },
  {
    id: 'paper-3',
    title: 'Final exam 3',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`If the length of a one-dimensional box is doubled, the ground-state energy of a particle in it becomes (a) half (b) one-fourth (c) double (d) four times`),
        a(String.raw`The band gap of an intrinsic semiconductor such as silicon is about (a) $0\ \text{eV}$ (b) $1.1\ \text{eV}$ (c) $6\ \text{eV}$ (d) $10\ \text{eV}$`),
        a(String.raw`$|\psi|^2$ gives (a) the probability density of the electron (b) its energy (c) its momentum (d) its charge`),
        a(String.raw`How many degrees of freedom does the one-component water system have at its triple point?`),
        a(String.raw`A first-order reaction has $k = 0.0693\ \text{min}^{-1}$. Find its half-life.`),
        a(String.raw`A catalyst increases the rate of a reaction by (a) lowering the activation energy (b) making $\Delta H$ more negative (c) shifting the equilibrium (d) making $\Delta G^\circ$ more negative`),
        a(String.raw`The product formed in an $\ce{H2}$–$\ce{O2}$ fuel cell is (a) $\ce{H2O}$ (b) $\ce{H2O2}$ (c) $\ce{O3}$ (d) $\ce{CO2}$`),
        a(String.raw`Galvanising is the coating of iron with (a) zinc (b) tin (c) nickel (d) chromium`),
        a(String.raw`Nanomaterials have at least one dimension in the range (a) $1$–$100\ \text{nm}$ (b) $1$–$100\ \mu\text{m}$ (c) $0.01$–$0.1\ \text{nm}$ (d) $1$–$100\ \text{mm}$`),
        a(String.raw`In paper chromatography a spot moves $3.0\ \text{cm}$ while the solvent front moves $7.5\ \text{cm}$. Find the $R_f$ value.`),
      ] },
      { ...B, questions: [
        b(String.raw`The $\pi$ electrons of 1,3-butadiene can be treated as particles in a one-dimensional box of length $0.578\ \text{nm}$. Calculate the energy of the lowest $\pi \to \pi^*$ transition ($n = 2 \to 3$) and the wavelength of light absorbed. ($h = 6.626 \times 10^{-34}\ \text{J s}$, $m_e = 9.109 \times 10^{-31}\ \text{kg}$, $c = 3.0 \times 10^{8}\ \text{m s}^{-1}$)`),
        b(String.raw`What is a catalyst? State the characteristics of catalysis and distinguish between homogeneous and heterogeneous catalysis with one example each. What is meant by a catalytic promoter and a catalytic poison?`),
        b(String.raw`A first-order reaction is $50\%$ complete in $30\ \text{min}$. Calculate the time needed for $90\%$ completion and the percentage of reactant left after $60\ \text{min}$.`),
        b(String.raw`Explain the mechanism of electrochemical (wet) corrosion of iron by hydrogen evolution and by oxygen absorption, with reactions.`),
        b(String.raw`Calculate the amounts of lime ($90\%$ pure) and soda ($100\%$ pure) needed to soften $10{,}000\ \text{L}$ of water containing, per litre: $\ce{Ca(HCO3)2} = 16.2\ \text{mg}$, $\ce{Mg(HCO3)2} = 7.3\ \text{mg}$, $\ce{CaCl2} = 22.2\ \text{mg}$, $\ce{MgSO4} = 12.0\ \text{mg}$. (Molar masses in $\text{g mol}^{-1}$: $\ce{Ca(HCO3)2}$ 162, $\ce{Mg(HCO3)2}$ 146, $\ce{CaCl2}$ 111, $\ce{MgSO4}$ 120, $\ce{CaCO3}$ 100, $\ce{Ca(OH)2}$ 74, $\ce{Na2CO3}$ 106)`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) Write the time-independent Schrödinger equation and explain each term. What are the physical meanings of $\psi$ and $\psi^2$? State the conditions for an acceptable (well-behaved) wave function. [6] (b) Explain conductors, semiconductors and insulators using band theory, with band diagrams. Distinguish between n-type and p-type semiconductors. [5] (c) Silicon begins to absorb light at wavelengths shorter than $1100\ \text{nm}$. Calculate its band gap in eV. ($h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^{8}\ \text{m s}^{-1}$, $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$) [4]`),
        c(String.raw`(a) State the phase rule and define phase, component and degrees of freedom. Draw and explain the phase diagram of the water system, applying the phase rule to an area, a curve and the triple point. Why does the fusion curve of ice slope to the left? [7] (b) Derive the integrated rate equation of a first-order reaction and show that its half-life does not depend on the initial concentration. A first-order reaction is $20\%$ complete in $15\ \text{min}$. Calculate the rate constant and the time for $75\%$ completion. [8]`),
        c(String.raw`(a) Describe the construction and working of an $\ce{H2}$–$\ce{O2}$ fuel cell with electrode reactions, and give its advantages. Calculate its standard EMF given $\Delta G^\circ = -237.1\ \text{kJ mol}^{-1}$ for the formation of liquid water. ($F = 96485\ \text{C mol}^{-1}$) [8] (b) Explain cathodic protection by the sacrificial anode and impressed current methods. Compare galvanising and tinning, and list the factors that affect the rate of corrosion. [7]`),
        c(String.raw`(a) What is a composite material? Name its constituents and their roles, classify composites, and give applications of fibre-reinforced plastics. [5] (b) What are nanomaterials and why do their properties differ from the bulk? Taking particles as spheres, calculate the surface-to-volume ratio for particles of diameter $10\ \text{nm}$ and $1\ \mu\text{m}$, and how many times larger the first is. [5] (c) Outline the steps in the treatment of municipal drinking water, explaining coagulation and break-point chlorination. [5]`),
        c(String.raw`(a) State the principle of chromatography. Explain thin-layer chromatography and the meaning of the $R_f$ value. [6] (b) Outline the principle of NMR spectroscopy. What is chemical shift, and why is TMS used as the reference? How many signals does the $^1\text{H}$ NMR spectrum of ethanol show? [5] (c) A $\ce{Na2CO3}$ solution is made by dissolving $0.5300 \pm 0.0002\ \text{g}$ ($M = 106.0\ \text{g mol}^{-1}$) in a $100.0 \pm 0.1\ \text{mL}$ flask. Calculate the molarity and its absolute uncertainty, adding the relative uncertainties (worst case). [4]`),
      ] },
    ],
  },
];

export default papers;
