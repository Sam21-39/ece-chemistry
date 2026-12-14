import basics from './chapters/basics';
import atomicStructure from './chapters/atomic-structure';
import thermodynamics from './chapters/thermodynamics';
import kinetics from './chapters/kinetics';
import electrochemistry from './chapters/electrochemistry';
import materialsWater from './chapters/materials-water';
import instrumental from './chapters/instrumental';
import papers from './papers';

export const chapters = [basics, atomicStructure, thermodynamics, kinetics, electrochemistry, materialsWater, instrumental];
export const chapterById = (id: string) => chapters.find((c) => c.id === id);
export { papers };
