'use strict';
/* name, what it is, one fact from its README, language, version, extra link, own address */
const SITE={url:'https://github.com/openfluids/',
 flat:['fftkit','dsgbr','quadros','hpckit','openmodalpy','chaos-atlas'],turn:{fftkit:-.75},pit:{'linstabpy':.42,'openmodalpy':.3,'dynachaos':.1},
 groups:[['Stability and solvers',[
  ['linstabpy','linear stability and resolvent analysis','Compressible viscous flows, sparse solvers','Python','','https://linstabpy.vercel.app/'],
  ['nekStab','stability and bifurcation for Nek5000','Steady states, periodic orbits, global modes','Fortran','','','https://github.com/nekStab/nekStab'],
  ['dolfinx-rans','RANS turbulence in DOLFINx','Two k-ω models; not under active development','Python']]],
 ['Analysis',[
  ['openmodalpy','nine modal decompositions, one API','One config file runs any of them','Python'],
  ['fftkit','spectra, one FFT API over eight backends','Change the backend, keep your code','Python'],
  ['dsgbr','peaks in noisy, sloped spectra','The threshold follows the slope','Python'],
  ['dynachaos','Lyapunov exponents, recurrence, entropy','Rust kernels with Python fallbacks','Python','','https://openfluids.github.io/dynachaos/']],'f'],
 ['Explore and run',[
  ['chaos-atlas','chaotic systems in the browser','Ten maps, also a Python package','TypeScript','','https://openfluids.github.io/chaos-atlas/'],
  ['hpckit','Slurm runs from a local checkout','Your tools, listed in one YAML file','Python'],
  ['quadros','snapshots to frames and videos','Nek5000 first, other formats through PyVista','Python']]]]};
