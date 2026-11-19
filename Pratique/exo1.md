# Exercice 1 — Ajouter une FAQ au site Althea

**Niveau :** B1 · **Durée :** 25 minutes · **Organisation :** individuel, puis vérification en binôme.

À réaliser après les TP1 et TP2, avant de commencer le CSS.

## Votre mission

Les visiteurs du site Althea souhaitent savoir à quoi sert le site et s’ils peuvent acheter les produits. Ajoutez une page de questions fréquentes (FAQ), rendez-la accessible depuis l’accueil et documentez cet ajout. Enregistrez chaque étape dans Git pour garder un historique facile à comprendre.

Vous allez pratiquer : `git status`, `git add`, `git diff`, `git diff --staged`, `git commit` et `git log --oneline`.

## 1. Préparer votre espace — 3 min

1. Ouvrez dans VS Code le dossier de travail utilisé pour les TP1 et TP2 : `althea-b1`.
2. Ouvrez un terminal dans ce dossier, à la racine du dépôt Git.
3. Vérifiez l’état du dépôt et affichez l’historique.
4. Notez le nombre de commits présents au départ : **_____**.

**Point de contrôle :** les six pages HTML et le README des TP existent. L’état du dépôt doit être propre. Si des modifications sont encore en cours, faites le point avec le formateur avant de poursuivre.

Le dépôt existe déjà : ne relancez pas `git init`. Travaillez dans votre projet, pas dans le kit de référence.

## 2. Créer une page FAQ — 7 min

Dans l’éditeur, créez `faq.html` à côté de `index.html`. Copiez ce code puis enregistrez le fichier :

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Althea Systems — Questions fréquentes</title>
</head>
<body>
  <header>
    <a href="index.html">Retour à l’accueil</a>
  </header>
  <main>
    <h1>Questions fréquentes</h1>
    <h2>À quoi sert ce site ?</h2>
    <p>Ce site présente un catalogue fictif de matériel médical.</p>
    <h2>Peut-on acheter les produits ?</h2>
    <p>Non, il s’agit d’un projet pédagogique sans vente réelle.</p>
  </main>
</body>
</html>
```

1. Ouvrez la page dans votre navigateur et vérifiez son affichage.
2. Observez son état dans Git. Est-elle déjà suivie ?
3. Lancez `git diff`. La nouvelle page apparaît-elle ? Notez votre observation.
4. Préparez **uniquement** `faq.html` avec `git add`.
5. Affichez les différences préparées avec `git diff --staged`.
6. Créez un commit avec un message qui décrit précisément l’ajout.
7. Vérifiez que le dépôt est propre.

**Résultat attendu :** une nouvelle page et un nouveau commit.

## 3. Relier la FAQ à l’accueil — 6 min

Dans `index.html`, ajoutez cette ligne dans la navigation existante, juste avant `</nav>`, puis enregistrez :

```html
<a href="faq.html">Questions fréquentes</a>
```

1. Rafraîchissez l’accueil dans le navigateur.
2. Cliquez sur « Questions fréquentes », puis sur « Retour à l’accueil ».
3. Consultez `git status`, puis `git diff` : repérez la ligne ajoutée.
4. Préparez uniquement le fichier modifié.
5. Relisez les changements préparés, puis créez un deuxième commit avec un message adapté.

**Résultat attendu :** la navigation aller-retour fonctionne. Le titre d’accueil personnalisé au TP2 est conservé.

## 4. Documenter la nouvelle page — 4 min

Dans `README.md`, sous la rubrique « Plan », ajoutez :

```text
Une page de questions fréquentes est accessible depuis l’accueil.
```

Sans recopier toutes les étapes précédentes, réalisez le cycle complet :

**Enregistrer le fichier → observer l’état → comparer → préparer → relire → créer un commit → vérifier.**

**Résultat attendu :** un troisième nouveau commit et un dépôt propre.

## 5. Vérifier et expliquer — 5 min

Affichez l’historique et présentez votre résultat à un camarade.

- [ ] La FAQ contient les deux questions et leurs réponses.
- [ ] Les liens entre l’accueil et la FAQ fonctionnent.
- [ ] Le README mentionne la FAQ.
- [ ] Trois nouveaux commits existent, avec un message précis pour chaque étape.
- [ ] Le dépôt est propre à la fin de l’exercice.

Si vous aviez trois commits à la fin du TP2, vous devez maintenant en avoir six. Sinon, vérifiez que vous avez bien **trois commits de plus qu’au départ**.

Répondez oralement :

1. Quelle différence faites-vous entre enregistrer un fichier dans VS Code et créer un commit ?
2. Que fait `git add` ?
3. Pourquoi `git diff` n’affichait-il pas le contenu de la FAQ avant son premier ajout ?
4. Pourquoi avoir créé trois commits plutôt qu’un seul nommé « modifications » ?

**À montrer au formateur :** le site dans le navigateur, `git log --oneline` et `git status`. Aucun envoi sur GitHub n’est nécessaire.

## Aide si vous êtes bloqué

| Commande | Utilité |
| --- | --- |
| `git status` | Voir les fichiers non suivis, modifiés ou préparés |
| `git diff` | Voir les modifications non préparées des fichiers déjà suivis |
| `git add nom-du-fichier` | Préparer le contenu actuel d’un fichier pour le prochain commit |
| `git diff --staged` | Relire les changements qui entreront dans le prochain commit |
| `git commit -m "Message précis"` | Enregistrer les changements préparés dans l’historique local |
| `git log --oneline` | Afficher l’historique sous forme compacte |

Si Git affiche les différences ou l’historique dans un écran paginé, appuyez sur `q` pour revenir au terminal.
