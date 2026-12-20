# Image de Bulles : famille « statique » du standard saqiya (section « docker » de game.json).
# Les fichiers du jeu (liste « files » de game.json, copiés par scripts/build.mjs) servis en lecture seule par scripts/serveur.mjs.
FROM node:22-alpine AS construction
WORKDIR /src
COPY . .
RUN node scripts/build.mjs

FROM node:22-alpine
ENV NODE_ENV=production PORT=8080 BASE_PATH=/jeux/bulles/
WORKDIR /app
COPY package.json ./
COPY scripts/serveur.mjs scripts/
COPY --from=construction /src/dist public/
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -q -O /dev/null "http://127.0.0.1:${PORT}${BASE_PATH}sante" || exit 1
CMD ["node", "scripts/serveur.mjs"]
