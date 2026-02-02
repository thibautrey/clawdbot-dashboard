# 📋 Instructions — Publier sur GitHub & ClawdHub

## Étape 1: Créer le repo GitHub

1. **Va sur https://github.com/new**
2. **Crée un nouveau repo:**
   - Nom: `clawdbot-dashboard`
   - Description: "A modern dashboard for Clawdbot with analytics, skills browser, and workspace stats"
   - **PUBLIC** ✅
   - Pas de README (on en a déjà un)
   - License: MIT
   - Clique **Create repository**

## Étape 2: Pousser le code

```bash
cd /Users/thibautrey/gitRepo/clawdbot-dashboard

# Ajoute l'origin GitHub (remplace USERNAME par ton username)
git remote add origin https://github.com/thibautrey/clawdbot-dashboard.git

# Renomme la branche si nécessaire
git branch -M main

# Pousse tout
git push -u origin main
```

## Étape 3: Vérifier sur GitHub

- Va sur https://github.com/thibautrey/clawdbot-dashboard
- Vérife que le code est là ✅
- Vérife que SKILL.md, README.md, LICENSE sont visibles ✅

## Étape 4: Publier sur ClawdHub

```bash
# Installe le CLI ClawdHub (si pas déjà installé)
npm install -g clawdhub

# Authentifie-toi
clawdhub login

# Publie le skill
clawdhub publish --path /Users/thibautrey/gitRepo/clawdbot-dashboard

# Ou: clawdhub publish (si tu es dans le répertoire)
```

## Étape 5: Vérifier la publication

- Va sur https://clawdhub.com
- Recherche "clawdbot-dashboard"
- Tu devrais voir ton skill avec badge publié! ✅

## Maintenance future

```bash
# Faire des mises à jour
git add -A
git commit -m "Description des changements"
git push origin main

# Publier une nouvelle version sur ClawdHub
clawdhub publish --update
```

## 📦 Utilisateurs pourront installer via

```bash
clawdbot skills install clawdbot-dashboard
```

---

**C'est tout! 🎉 Ton dashboard sera accessible à tous les utilisateurs Clawdbot!**
