// src/data/subjects.js
import { BrainCircuit, Code, Database, Globe, Lock, Terminal, Smartphone, Binary, Settings } from 'lucide-react';

export const subjects = [
  { id: 'ml', name: 'Machine Learning', icon: BrainCircuit, comingSoon: false },
  { id: 'ip', name: 'Intro to Programming', icon: Code, comingSoon: true },
  { id: 'ics', name: 'Computer Systems', icon: Terminal, comingSoon: true },
  { id: 'oop', name: 'Object Oriented Concepts', icon: Binary, comingSoon: true },
  { id: 'dbms', name: 'Database Systems', icon: Database, comingSoon: true },
  { id: 'iwt', name: 'Internet & Web Tech', icon: Globe, comingSoon: true },
  { id: 'mad', name: 'Mobile App Development', icon: Smartphone, comingSoon: true },
  { id: 'ias', name: 'Information Security', icon: Lock, comingSoon: true },
  { id: 'se', name: 'Software Engineering', icon: Settings, comingSoon: true },
];