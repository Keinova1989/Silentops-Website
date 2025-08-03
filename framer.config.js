module.exports = {
  buildCommand: "npm run build",
  outputDirectory: ".next",
  installCommand: "npm install",
  devCommand: "npm run dev",
  framework: "nextjs",
  // Configuration spécifique pour Framer
  environmentVariables: {
    NODE_ENV: "production"
  }
}; 