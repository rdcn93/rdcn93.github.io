// Certificaciones y cursos (fuente: LinkedIn, 29-nov-2026). Lo más reciente primero.
// "featured" las resalta como insignias principales.
import type { L } from '../i18n/config';

export type Certification = {
  name: string;
  issuer: string;
  date: string; // YYYY-MM
  featured?: boolean;
  credentialId?: string;
  note?: L;
};

export const certifications: Certification[] = [
  { name: 'DevOps Essentials for Data Engineering', issuer: 'Databricks', date: '2026-10', featured: true, credentialId: '197278701' },
  { name: 'Build Data Pipelines with Lakeflow Spark Declarative Pipelines', issuer: 'Databricks', date: '2026-10', featured: true, credentialId: '197248487' },
  { name: 'Deploy Workloads with Lakeflow Jobs', issuer: 'Databricks', date: '2026-10', featured: true, credentialId: '197019673' },
  { name: 'Data Ingestion with Lakeflow Connect', issuer: 'Databricks', date: '2026-10', featured: true, credentialId: '196603831' },
  { name: 'Specialization in Databricks Associate', issuer: 'DMC Institute', date: '2026-04' },
  { name: 'Deep Learning', issuer: 'DMC Institute', date: '2023-07' },
  { name: 'Data Wrangling, Analysis and AB Testing with SQL', issuer: 'Coursera', date: '2022-12', credentialId: 'KZ2DSU4WHX58' },
  { name: 'SQL for Data Science', issuer: 'Coursera', date: '2022-11', credentialId: 'QRH4CWCYAQ9V' },
  { name: 'Python for Everybody (Specialization)', issuer: 'Coursera', date: '2022-10', credentialId: '53TWQZ8GXSKX' },
  { name: 'Big Data', issuer: 'Cibertec', date: '2020-01' },
  { name: 'Machine Learning Immersion', issuer: 'DMC Institute', date: '2019-04' },
];
