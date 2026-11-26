import { defineRailway, github, project, service } from "railway/iac";

export default defineRailway(() => {
  const crowMuestras = github("JuanCordoneda/crow-muestras", { branch: "main", checkSuites: false });

  const comptoirDuPerou = service("comptoir-du-perou", {
    source: crowMuestras,
    build: { buildEnvironment: "V3", builder: "DOCKERFILE", dockerfilePath: "Dockerfile" },
    healthcheck: "/",
    healthcheckTimeout: 60,
    replicas: { "sfo": 1 },
  });
  const crowMuestras2 = service("crow-muestras", {
    source: crowMuestras,
    build: { buildEnvironment: "V3", builder: "DOCKERFILE", dockerfilePath: "Dockerfile" },
    healthcheck: "/",
    healthcheckTimeout: 60,
    replicas: { "sfo": 1 },
  });

  return project("amusing-magic", {
    variables: { managed: false },
    resources: [comptoirDuPerou, crowMuestras2],
  });
});
