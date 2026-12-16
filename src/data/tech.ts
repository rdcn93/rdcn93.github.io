// Tecnologías del carrusel (iconos de Devicon, licencia MIT).
// Para añadir una: busca el SVG en node_modules/devicon/icons/<nombre>/ e impórtalo aquí.
import dotnet from 'devicon/icons/dotnetcore/dotnetcore-original.svg';
import csharp from 'devicon/icons/csharp/csharp-original.svg';
import react from 'devicon/icons/react/react-original.svg';
import typescript from 'devicon/icons/typescript/typescript-original.svg';
import nextjs from 'devicon/icons/nextjs/nextjs-original.svg';
import python from 'devicon/icons/python/python-original.svg';
import django from 'devicon/icons/django/django-plain.svg';
import angular from 'devicon/icons/angular/angular-original.svg';
import nodejs from 'devicon/icons/nodejs/nodejs-original.svg';
import sqlserver from 'devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg';
import postgresql from 'devicon/icons/postgresql/postgresql-original.svg';
import azure from 'devicon/icons/azure/azure-original.svg';
import aws from 'devicon/icons/amazonwebservices/amazonwebservices-original.svg';
import docker from 'devicon/icons/docker/docker-original.svg';
import githubactions from 'devicon/icons/githubactions/githubactions-original.svg';
import azuredevops from 'devicon/icons/azuredevops/azuredevops-original.svg';
import git from 'devicon/icons/git/git-original.svg';
import jest from 'devicon/icons/jest/jest-plain.svg';
import claude from 'devicon/icons/claude/claude-original.svg';
// Databricks no está en Devicon: ícono de Simple Icons (CC0) en su color oficial.
import databricks from '../assets/tech/databricks.svg';

// El título del carrusel está en src/i18n/ui.ts (clave tech.title).
export const tech = [
  { name: '.NET', icon: dotnet },
  { name: 'C#', icon: csharp },
  { name: 'React', icon: react },
  { name: 'TypeScript', icon: typescript },
  { name: 'Next.js', icon: nextjs },
  { name: 'Python', icon: python },
  { name: 'Databricks', icon: databricks },
  { name: 'Django', icon: django },
  { name: 'Angular', icon: angular },
  { name: 'Node.js', icon: nodejs },
  { name: 'SQL Server', icon: sqlserver },
  { name: 'PostgreSQL', icon: postgresql },
  { name: 'Azure', icon: azure },
  { name: 'AWS', icon: aws },
  { name: 'Docker', icon: docker },
  { name: 'GitHub Actions', icon: githubactions },
  { name: 'Azure DevOps', icon: azuredevops },
  { name: 'Git', icon: git },
  { name: 'Jest', icon: jest },
  { name: 'Claude', icon: claude },
];
